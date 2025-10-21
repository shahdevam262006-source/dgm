import { WorkoutSession } from '../types';

const WORKOUT_HISTORY_KEY = 'aegis_workout_history';

export const getWorkoutHistory = (): WorkoutSession[] => {
    try {
        const historyJson = localStorage.getItem(WORKOUT_HISTORY_KEY);
        if (historyJson) {
            return JSON.parse(historyJson);
        }
    } catch (error) {
        console.error("Failed to parse workout history:", error);
    }
    return [];
};

export const saveWorkoutSession = (session: WorkoutSession): void => {
    const history = getWorkoutHistory();
    history.push(session);
    try {
        localStorage.setItem(WORKOUT_HISTORY_KEY, JSON.stringify(history));
    } catch (error) {
        console.error("Failed to save workout session:", error);
    }
};

export const clearWorkoutHistory = (): void => {
    try {
        localStorage.removeItem(WORKOUT_HISTORY_KEY);
    } catch (error) {
        console.error("Failed to clear workout history:", error);
    }
}
