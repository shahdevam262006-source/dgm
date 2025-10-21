
import React, { useState, useMemo } from 'react';
import { exercises } from '../data/exercises';
import { Exercise } from '../types';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';

interface ExerciseLibraryViewProps {
  onBack: () => void;
  onSelectExercise: (exercise: Exercise) => void;
}

export const ExerciseLibraryView: React.FC<ExerciseLibraryViewProps> = ({ onBack, onSelectExercise }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'All' | 'Gym' | 'Home'>('All');

  const filteredExercises = useMemo(() => {
    return exercises
      .filter(ex => filter === 'All' || ex.category === filter)
      .filter(ex => ex.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm, filter]);

  return (
    <div className="text-white p-4 md:p-8 animate-fade-in">
      <button onClick={onBack} className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors mb-6">
        <ChevronLeftIcon className="w-5 h-5" />
        Back to Dashboard
      </button>

      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold">Exercise Library</h1>
        <p className="text-gray-400 mt-2">Find your next favorite exercise.</p>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6 max-w-4xl mx-auto">
        <input
          type="text"
          placeholder="Search exercises..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full bg-gray-700 text-white placeholder-gray-400 px-4 py-3 rounded-lg border-2 border-transparent focus:border-emerald-500 focus:outline-none transition-colors"
        />
        <div className="flex gap-2">
          {['All', 'Gym', 'Home'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat as 'All' | 'Gym' | 'Home')}
              className={`px-4 py-3 rounded-lg font-semibold transition-colors w-full ${filter === cat ? 'bg-emerald-500 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredExercises.map(ex => (
          <div
            key={ex.name}
            className="bg-gray-800 rounded-lg overflow-hidden shadow-lg cursor-pointer group transform hover:-translate-y-1 transition-transform"
            onClick={() => onSelectExercise(ex)}
          >
            <div className="w-full h-40 bg-gray-700">
              {ex.video ? (
                <video
                  src={ex.video}
                  poster={ex.image}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              ) : (
                <img src={ex.image} alt={ex.name} className="w-full h-40 object-cover" />
              )}
            </div>
            <div className="p-4">
              <h3 className="text-lg font-bold group-hover:text-emerald-400 transition-colors">{ex.name}</h3>
              <p className="text-sm text-gray-400">{ex.muscleGroup}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};