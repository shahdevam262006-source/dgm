import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { ExerciseLibraryView } from './components/ExerciseLibraryView';
import { ExerciseDetailModal } from './components/ExerciseDetailModal';
import { LiveTrainer } from './components/LiveTrainer';
import { WorkoutPlanView } from './components/WorkoutPlanView';
import { ProgressView } from './components/ProgressView';
import { Exercise } from './types';
import { WorkoutSummaryView } from './components/WorkoutSummaryView';
import { saveWorkoutSession } from './utils/storage';

type View = 'dashboard' | 'library' | 'plan' | 'progress' | 'live' | 'summary';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState<number | null>(null);

  const handleSelectExerciseFromLibrary = (exercise: Exercise) => {
    setSelectedExercise(exercise);
    setIsModalOpen(true);
  };

  const handleStartWorkout = (exercise: Exercise) => {
    setSelectedExercise(exercise);
    setSessionStartTime(Date.now());
    setCurrentView('live');
  };
  
  const handleSessionEnd = () => {
    if (selectedExercise && sessionStartTime) {
        const duration = Math.round((Date.now() - sessionStartTime) / 1000);
        // This is a simplified summary. A real app would track sets/reps.
        const sessionData = {
            id: sessionStartTime.toString(),
            date: new Date(sessionStartTime).toISOString(),
            exerciseName: selectedExercise.name,
            duration: duration,
            reps: 0, // Placeholder
            sets: 0, // Placeholder
            feedbackCount: 0, // Placeholder
        };
        saveWorkoutSession(sessionData);
    }
    setCurrentView('summary');
  };

  const handleSummaryDone = () => {
    setSelectedExercise(null);
    setSessionStartTime(null);
    setCurrentView('dashboard');
  }

  const renderView = () => {
    switch (currentView) {
      case 'library':
        return <ExerciseLibraryView onBack={() => setCurrentView('dashboard')} onSelectExercise={handleSelectExerciseFromLibrary} />;
      case 'plan':
        return <WorkoutPlanView onBack={() => setCurrentView('dashboard')} />;
      case 'progress':
        return <ProgressView onBack={() => setCurrentView('dashboard')} />;
      case 'live':
        if (selectedExercise) {
          return <LiveTrainer exercise={selectedExercise} onSessionEnd={handleSessionEnd} />;
        }
        // Fallback to dashboard if no exercise is selected
        setCurrentView('dashboard');
        return null;
      case 'summary':
          if (selectedExercise && sessionStartTime) {
              // Duration needs to be calculated again here for display, as state change might not be immediate
              const duration = Math.round((Date.now() - (sessionStartTime || Date.now())) / 1000);
              return <WorkoutSummaryView exerciseName={selectedExercise.name} duration={duration} onDone={handleSummaryDone} />;
          }
        // Fallback to dashboard if summary data is missing
        setCurrentView('dashboard');
        return null;
      case 'dashboard':
      default:
        return (
          <Dashboard
            onStartWorkout={handleStartWorkout}
            onViewLibrary={() => setCurrentView('library')}
            onViewPlan={() => setCurrentView('plan')}
            onViewProgress={() => setCurrentView('progress')}
          />
        );
    }
  };

  return (
    <main className="bg-gray-900 min-h-screen font-sans">
      {renderView()}
      {isModalOpen && selectedExercise && (
        <ExerciseDetailModal
          exercise={selectedExercise}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </main>
  );
};

export default App;
