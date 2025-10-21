
import React, { useState, useCallback } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Exercise } from '../types';
import Loader from './ui/Loader';

interface ExerciseDetailModalProps {
  exercise: Exercise;
  onClose: () => void;
}

export const ExerciseDetailModal: React.FC<ExerciseDetailModalProps> = ({ exercise, onClose }) => {
  const [aiResponse, setAiResponse] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const getAiHelp = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setAiResponse('');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const prompt = `
        Explain how to perform a "${exercise.name}" correctly.
        Provide step-by-step instructions.
        Mention 2-3 common mistakes to avoid.
        Keep the explanation clear and concise for a beginner.
        Format the response in simple Markdown with headings and lists.
      `;
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });
      setAiResponse(response.text);
    } catch (err) {
      console.error("AI help error:", err);
      setError("Could not get AI guidance at this time.");
    } finally {
      setIsLoading(false);
    }
  }, [exercise.name]);

  const formattedAiResponse = aiResponse
    .replace(/## (.*)/g, '<h3 class="text-lg font-bold text-emerald-300 mt-3 mb-1">$1</h3>')
    .replace(/\* (.*)/g, '<li class="ml-5 list-disc">$1</li>')
    .replace(/\n/g, '<br />');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50 animate-fade-in-fast" onClick={onClose}>
      <div className="bg-gray-800 text-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-6">
          <div className="flex justify-between items-start">
            <h2 className="text-3xl font-bold text-emerald-400 mb-2">{exercise.name}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl">&times;</button>
          </div>
          <p className="text-gray-400">{exercise.muscleGroup} | {exercise.category}</p>
          
          <div className="w-full aspect-video bg-gray-700 rounded-md my-4 overflow-hidden">
            {exercise.video ? (
                <video
                    src={exercise.video}
                    poster={exercise.image}
                    className="w-full h-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                >
                    Your browser does not support the video tag.
                </video>
            ) : (
                <img src={exercise.image} alt={exercise.name} className="w-full h-auto object-cover" />
            )}
          </div>

          <p className="text-gray-300 mb-4">{exercise.description}</p>
          
          <button
            onClick={getAiHelp}
            disabled={isLoading}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isLoading ? 'Aegis is thinking...' : 'Ask Aegis How to Perform'}
          </button>

          {isLoading && <div className="mt-4"><Loader /></div>}
          {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
          {aiResponse && (
            <div className="mt-4 bg-gray-900 p-4 rounded-lg border border-gray-700">
              <div className="prose prose-invert text-gray-300" dangerouslySetInnerHTML={{ __html: formattedAiResponse }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};