import React from 'react';

interface WorkoutSummaryViewProps {
  exerciseName: string;
  duration: number; // seconds
  onDone: () => void;
}

export const WorkoutSummaryView: React.FC<WorkoutSummaryViewProps> = ({
  exerciseName,
  duration,
  onDone,
}) => {
  const minutes = Math.floor(duration / 60);
  const seconds = duration % 60;

  return (
    <div className="text-white flex flex-col items-center justify-center h-full p-8 animate-fade-in">
      <div className="bg-gray-800 p-10 rounded-2xl shadow-2xl text-center max-w-lg w-full">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-emerald-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h1 className="text-4xl font-bold mb-2">Workout Complete!</h1>
        <p className="text-gray-400 mb-6">Great job finishing your session.</p>
        
        <div className="space-y-4 text-left bg-gray-700 p-6 rounded-lg">
            <div>
                <p className="text-sm text-gray-400">Exercise</p>
                <p className="text-xl font-semibold">{exerciseName}</p>
            </div>
            <div>
                <p className="text-sm text-gray-400">Duration</p>
                <p className="text-xl font-semibold">{minutes > 0 ? `${minutes} min ` : ''}{seconds} sec</p>
            </div>
        </div>

        <button
          onClick={onDone}
          className="w-full mt-8 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg transition-colors text-lg"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};
