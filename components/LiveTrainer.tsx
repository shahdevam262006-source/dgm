import React, { useState, useRef, useEffect, useCallback } from 'react';
// FIX: Removed `LiveSession` from import as it is not an exported member.
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { Exercise } from '../types';
import { decode, decodeAudioData, createBlob } from '../utils/audio';
import { blobToBase64 } from '../utils/image';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';

// FIX: Infer the LiveSession promise type as it's not exported from the SDK.
type LiveSessionPromise = ReturnType<InstanceType<typeof GoogleGenAI>['live']['connect']>;

interface LiveTrainerProps {
  exercise: Exercise;
  onSessionEnd: () => void;
}

const FRAME_RATE = 2; // frames per second
const JPEG_QUALITY = 0.7;

export const LiveTrainer: React.FC<LiveTrainerProps> = ({ exercise, onSessionEnd }) => {
  const [status, setStatus] = useState('Initializing...');
  const [error, setError] = useState<string | null>(null);
  const [userTranscription, setUserTranscription] = useState('');
  const [trainerTranscription, setTrainerTranscription] = useState('');
  const [formCorrection, setFormCorrection] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const sessionPromiseRef = useRef<LiveSessionPromise | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const frameIntervalRef = useRef<number | null>(null);
  const correctionTimeoutRef = useRef<number | null>(null);

  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef(new Set<AudioBufferSourceNode>());

  const cleanup = useCallback(() => {
    console.log("Cleaning up resources...");
    if (correctionTimeoutRef.current) {
        clearTimeout(correctionTimeoutRef.current);
    }
    if (frameIntervalRef.current) {
        window.clearInterval(frameIntervalRef.current);
        frameIntervalRef.current = null;
    }
    if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
        mediaStreamRef.current = null;
    }
    if (scriptProcessorRef.current) {
        scriptProcessorRef.current.disconnect();
        scriptProcessorRef.current = null;
    }
    if (inputAudioContextRef.current && inputAudioContextRef.current.state !== 'closed') {
        inputAudioContextRef.current.close();
    }
    if (outputAudioContextRef.current && outputAudioContextRef.current.state !== 'closed') {
        outputAudioContextRef.current.close();
    }
    if (sessionPromiseRef.current) {
        sessionPromiseRef.current.then(session => session.close());
        sessionPromiseRef.current = null;
    }
  }, []);

  useEffect(() => {
    const startSession = async () => {
        setStatus('Requesting permissions...');
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
            mediaStreamRef.current = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
            setStatus('Connecting to AI Trainer...');

            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

            sessionPromiseRef.current = ai.live.connect({
                model: 'gemini-2.5-flash-native-audio-preview-09-2025',
                callbacks: {
                    onopen: () => {
                        setStatus('Connected! Starting session...');
                        startStreaming();
                    },
                    onmessage: handleServerMessage,
                    onerror: (e: ErrorEvent) => {
                        console.error('Session error:', e);
                        setError('A connection error occurred.');
                        cleanup();
                    },
                    onclose: (e: CloseEvent) => {
                        console.log('Session closed.');
                        cleanup();
                    },
                },
                config: {
                    responseModalities: [Modality.AUDIO],
                    inputAudioTranscription: {},
                    outputAudioTranscription: {},
                    systemInstruction: `You are an elite AI personal trainer named Aegis. Your goal is to provide real-time, encouraging, and precise feedback. The user is currently performing ${exercise.name}.

Your primary tasks are:
1.  **Analyze Form**: Watch the user's form closely via the video stream. Identify common mistakes associated with the ${exercise.name}. For example, for squats, this could be knees caving in or back rounding. For bench press, it could be an improper arch or bouncing the bar.
2.  **Provide Corrective Feedback**: When you spot a mistake, provide a clear, concise audio cue to correct it. **You MUST prefix this specific corrective feedback with "[CORRECTION]".** For example: "[CORRECTION] Keep your back straight." or "[CORRECTION] Lower the bar all the way to your chest."
3.  **Offer Encouragement**: In between corrections, provide motivation. Say things like "Great pace!", "You've got this!", "Push through one more rep!". Do NOT use the [CORRECTION] prefix for these.
4.  **Manage the Session**: Start by greeting the user and telling them to begin when they're ready.

Keep all responses short and direct for an active workout environment.`,
                },
            });
        } catch (err) {
            console.error('Permission or connection error:', err);
            setError('Could not access camera/microphone. Please check permissions.');
            setStatus('Failed');
        }
    };
    startSession();

    return () => {
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise.name]);

  const startStreaming = () => {
    if (!mediaStreamRef.current) return;

    // Audio streaming
    inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
    const source = inputAudioContextRef.current.createMediaStreamSource(mediaStreamRef.current);
    scriptProcessorRef.current = inputAudioContextRef.current.createScriptProcessor(4096, 1, 1);

    scriptProcessorRef.current.onaudioprocess = (audioProcessingEvent) => {
        const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
        const pcmBlob = createBlob(inputData);
        if (sessionPromiseRef.current) {
            sessionPromiseRef.current.then((session) => {
                session.sendRealtimeInput({ media: pcmBlob });
            });
        }
    };
    source.connect(scriptProcessorRef.current);
    scriptProcessorRef.current.connect(inputAudioContextRef.current.destination);

    // Video streaming
    const videoEl = videoRef.current;
    const canvasEl = canvasRef.current;
    if (!videoEl || !canvasEl) return;
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;

    frameIntervalRef.current = window.setInterval(() => {
        canvasEl.width = videoEl.videoWidth;
        canvasEl.height = videoEl.videoHeight;
        ctx.drawImage(videoEl, 0, 0, videoEl.videoWidth, videoEl.videoHeight);
        canvasEl.toBlob(
            async (blob) => {
                if (blob) {
                    const base64Data = await blobToBase64(blob);
                    // NOTE: This is important to ensure data is streamed only after the session promise resolves.
                    sessionPromiseRef.current?.then((session) => {
                        session.sendRealtimeInput({ media: { data: base64Data, mimeType: 'image/jpeg' } });
                    });
                }
            },
            'image/jpeg',
            JPEG_QUALITY
        );
    }, 1000 / FRAME_RATE);

    setStatus(`Live Training: ${exercise.name}`);
  };

  const handleServerMessage = async (message: LiveServerMessage) => {
      // Handle transcriptions
      if (message.serverContent?.inputTranscription) {
          setUserTranscription(prev => prev + message.serverContent.inputTranscription.text);
      }
      if (message.serverContent?.outputTranscription) {
          let newText = message.serverContent.outputTranscription.text;
          
          if (newText.includes('[CORRECTION]')) {
              const correctionText = newText.split('[CORRECTION]')[1].trim();
              setFormCorrection(correctionText);

              if (correctionTimeoutRef.current) {
                  clearTimeout(correctionTimeoutRef.current);
              }
              correctionTimeoutRef.current = window.setTimeout(() => {
                  setFormCorrection(null);
              }, 5000);

              newText = newText.replace('[CORRECTION]', '');
          } else if (formCorrection) {
              setFormCorrection(prev => (prev ? prev + newText : newText));
          }
          
          setTrainerTranscription(prev => prev + newText);
      }
      if (message.serverContent?.turnComplete) {
          setUserTranscription('');
          setTrainerTranscription('');
      }

      // Handle audio playback
      const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData.data;
      if (base64Audio) {
          if (!outputAudioContextRef.current) {
              outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
          }
          const outputAudioContext = outputAudioContextRef.current;
          const outputNode = outputAudioContext.createGain();
          outputNode.connect(outputAudioContext.destination);

          nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputAudioContext.currentTime);
          const audioBuffer = await decodeAudioData(decode(base64Audio), outputAudioContext, 24000, 1);
          const source = outputAudioContext.createBufferSource();
          source.buffer = audioBuffer;
          source.connect(outputNode);
          source.addEventListener('ended', () => {
              sourcesRef.current.delete(source);
          });
          source.start(nextStartTimeRef.current);
          nextStartTimeRef.current += audioBuffer.duration;
          sourcesRef.current.add(source);
      }

      if (message.serverContent?.interrupted) {
          for (const source of sourcesRef.current.values()) {
              source.stop();
              sourcesRef.current.delete(source);
          }
          nextStartTimeRef.current = 0;
      }
  };

  return (
    <div className="fixed inset-0 bg-gray-900 text-white flex flex-col p-4">
      <div className="flex justify-between items-center mb-4">
        <button onClick={onSessionEnd} className="p-2 rounded-full hover:bg-gray-700 transition-colors">
          <ChevronLeftIcon className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold text-emerald-400">{status}</h1>
        <div className="w-10"></div>
      </div>

      {error && <div className="bg-red-500 text-white p-4 rounded-lg text-center mb-4">{error}</div>}

      <div className="flex-grow flex flex-col md:flex-row gap-4 overflow-hidden">
        {/* Video Feed */}
        <div className="w-full md:w-2/3 h-1/2 md:h-full bg-black rounded-lg overflow-hidden relative shadow-2xl border-2 border-gray-700">
          <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover transform scaleX-[-1]"></video>
          <canvas ref={canvasRef} className="hidden"></canvas>
          <div className="absolute top-4 left-4 bg-black bg-opacity-50 px-3 py-1 rounded-lg">
            <p className="text-lg font-semibold">{exercise.name}</p>
          </div>
          {formCorrection && (
            <div className="absolute bottom-4 left-4 right-4 bg-yellow-400 text-black p-3 rounded-lg text-center font-bold text-lg animate-pulse shadow-lg flex items-center justify-center gap-2 z-10">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{formCorrection}</span>
            </div>
          )}
        </div>

        {/* Transcription and Controls */}
        <div className="w-full md:w-1/3 h-1/2 md:h-full flex flex-col bg-gray-800 rounded-lg p-6 shadow-2xl">
          <h2 className="text-xl font-semibold mb-4 text-emerald-300">Live Feedback</h2>
          <div className="flex-grow space-y-4 overflow-y-auto pr-2">
              <div className="min-h-[80px]">
                  <p className="font-bold text-gray-400">Aegis Trainer:</p>
                  <p className="text-lg text-emerald-200 italic">{trainerTranscription || "Listening..."}</p>
              </div>
              <div className="min-h-[60px]">
                  <p className="font-bold text-gray-400">You:</p>
                  <p className="text-md text-gray-300 italic">{userTranscription || "..."}</p>
              </div>
          </div>
          <button
            onClick={onSessionEnd}
            className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-colors text-lg"
          >
            End Workout
          </button>
        </div>
      </div>
    </div>
  );
};
