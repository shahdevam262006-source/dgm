import React, { useMemo, useState } from 'react';
import { getWorkoutHistory } from '../utils/storage';
import LineChart from './charts/LineChart';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';

interface ProgressViewProps {
  onBack: () => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({ onBack }) => {
    const history = useMemo(() => getWorkoutHistory(), []);
    const [selectedExercise, setSelectedExercise] = useState<string>('All');

    const availableExercises = useMemo(() => {
        const exerciseNames = new Set(history.map(s => s.exerciseName));
        return ['All', ...Array.from(exerciseNames)];
    }, [history]);
    
    const chartData = useMemo(() => {
        const filteredHistory = history.filter(
            s => selectedExercise === 'All' || s.exerciseName === selectedExercise
        );
        
        if (filteredHistory.length === 0) return [];
        
        const aggregatedByDate: { [key: string]: { totalDuration: number; count: number } } = {};

        filteredHistory.forEach(session => {
            const date = new Date(session.date).toLocaleDateString();
            if (!aggregatedByDate[date]) {
                aggregatedByDate[date] = { totalDuration: 0, count: 0 };
            }
            aggregatedByDate[date].totalDuration += session.duration;
            aggregatedByDate[date].count += 1;
        });
        
        return Object.entries(aggregatedByDate)
            .map(([date, data]) => ({
                label: date,
                value: Math.round(data.totalDuration / 60) // duration in minutes
            }))
            .sort((a, b) => new Date(a.label).getTime() - new Date(b.label).getTime());

    }, [history, selectedExercise]);
    
    const totalDuration = useMemo(() => history.reduce((acc, curr) => acc + curr.duration, 0), [history]);
    const totalSessions = history.length;
    const favoriteExercise = useMemo(() => {
        if (history.length === 0) return 'N/A';
        const counts = history.reduce((acc, curr) => {
            acc[curr.exerciseName] = (acc[curr.exerciseName] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
    }, [history]);

    return (
        <div className="text-white p-4 md:p-8 animate-fade-in">
            <button onClick={onBack} className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors mb-6">
                <ChevronLeftIcon className="w-5 h-5" />
                Back to Dashboard
            </button>

            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold">Your Progress</h1>
                <p className="text-gray-400 mt-2">Track your journey and celebrate your milestones.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-center">
                <div className="bg-gray-800 p-6 rounded-lg">
                    <p className="text-gray-400 text-sm">Total Workout Time</p>
                    <p className="text-3xl font-bold text-emerald-400">{(totalDuration / 60).toFixed(1)} mins</p>
                </div>
                 <div className="bg-gray-800 p-6 rounded-lg">
                    <p className="text-gray-400 text-sm">Total Sessions</p>
                    <p className="text-3xl font-bold text-emerald-400">{totalSessions}</p>
                </div>
                 <div className="bg-gray-800 p-6 rounded-lg">
                    <p className="text-gray-400 text-sm">Favorite Exercise</p>
                    <p className="text-3xl font-bold text-emerald-400">{favoriteExercise}</p>
                </div>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold">Workout Duration (minutes)</h2>
                    <select
                        value={selectedExercise}
                        onChange={e => setSelectedExercise(e.target.value)}
                        className="bg-gray-700 text-white px-3 py-1 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                        {availableExercises.map(ex => (
                            <option key={ex} value={ex}>{ex}</option>
                        ))}
                    </select>
                </div>
                 <div className="w-full overflow-x-auto">
                    <LineChart data={chartData} width={800} height={300} />
                 </div>
            </div>
        </div>
    );
};
