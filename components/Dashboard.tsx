import React from 'react';
import { workoutPlan } from '../data/exercises';
import { Exercise } from '../types';

interface DashboardProps {
  onStartWorkout: (exercise: Exercise) => void;
  onViewPlan: () => void;
  onViewLibrary: () => void;
  onViewProgress: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onStartWorkout, onViewPlan, onViewLibrary, onViewProgress }) => {
  const today = new Date().toLocaleString('en-US', { weekday: 'long' });
  const todaysWorkout = workoutPlan.find(p => p.day === today);

  return (
    <div className="text-white p-4 md:p-8 animate-fade-in">
      <header className="text-center mb-10">
        <h1 className="text-5xl font-extrabold">Welcome to <span className="text-emerald-400">Aegis AI</span></h1>
        <p className="text-gray-400 mt-2 text-lg">Your AI-powered personal trainer.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Today's Workout */}
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
          <h2 className="text-2xl font-bold mb-4">Today's Focus: {todaysWorkout?.title || 'Rest Day'}</h2>
          {todaysWorkout && todaysWorkout.workouts.length > 0 ? (
            <ul className="space-y-3">
              {todaysWorkout.workouts.map((item, index) => (
                <li
                  key={index}
                  onClick={() => onStartWorkout(item.exercise)}
                  className="flex justify-between items-center bg-gray-700 p-3 rounded-md hover:bg-gray-600 cursor-pointer transition-colors"
                >
                  <div>
                      <p className="font-semibold">{item.exercise.name}</p>
                      <p className="text-sm text-gray-400">{item.sets} sets x {item.reps} reps</p>
                  </div>
                   <button className="bg-emerald-500 text-white px-4 py-1 rounded-md text-sm font-bold hover:bg-emerald-600">
                     Start
                   </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-400">Enjoy your rest day! Recovery is key.</p>
          )}
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-2 gap-6">
          <DashboardCard title="Workout Plan" description="View your full weekly schedule" onClick={onViewPlan} />
          <DashboardCard title="Exercise Library" description="Explore all exercises" onClick={onViewLibrary} />
          <DashboardCard title="Track Progress" description="See your improvements" onClick={onViewProgress} />
          <DashboardCard title="Quick Start" description="Pick any exercise" onClick={onViewLibrary} />
        </div>
      </div>
    </div>
  );
};

interface DashboardCardProps {
    title: string;
    description: string;
    onClick: () => void;
}
const DashboardCard: React.FC<DashboardCardProps> = ({ title, description, onClick }) => (
    <div
        onClick={onClick}
        className="bg-gray-800 p-6 rounded-xl shadow-lg cursor-pointer flex flex-col justify-between items-center text-center hover:bg-gray-700 hover:-translate-y-1 transition-transform"
    >
        <div>
            <h3 className="text-xl font-bold text-emerald-400">{title}</h3>
            <p className="text-gray-400 mt-1 text-sm">{description}</p>
        </div>
    </div>
);
