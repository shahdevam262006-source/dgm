
import React from 'react';
import { workoutPlan } from '../data/exercises';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';

interface WorkoutPlanViewProps {
  onBack: () => void;
}

export const WorkoutPlanView: React.FC<WorkoutPlanViewProps> = ({ onBack }) => {
  return (
    <div className="text-white p-4 md:p-8 animate-fade-in">
      <button onClick={onBack} className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors mb-6">
        <ChevronLeftIcon className="w-5 h-5" />
        Back to Dashboard
      </button>

      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold">Weekly Workout Plan</h1>
        <p className="text-gray-400 mt-2">Your roadmap to success for the week.</p>
      </div>

      <div className="space-y-8 max-w-5xl mx-auto">
        {workoutPlan.map(dayPlan => (
          <div key={dayPlan.day} className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
            <h2 className="text-2xl font-bold text-emerald-400 border-b border-gray-600 pb-3 mb-4">{dayPlan.day} - <span className="text-white font-semibold">{dayPlan.title}</span></h2>
            {dayPlan.workouts.length > 0 ? (
              <ul className="space-y-3">
                {dayPlan.workouts.map((item, index) => (
                  <li key={index} className="flex justify-between items-center bg-gray-700 p-3 rounded-md">
                    <span className="font-medium">{item.exercise.name}</span>
                    <span className="text-gray-300">{item.sets} sets x {item.reps} reps</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-400">Rest and recover.</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
