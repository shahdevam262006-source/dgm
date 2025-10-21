export interface Exercise {
  name: string;
  category: 'Gym' | 'Home' | 'Cardio';
  muscleGroup: string;
  description: string;
  image: string;
  video: string;
}

export interface WorkoutItem {
  exercise: Exercise;
  sets: number;
  reps: string;
}

export interface DailyWorkout {
  day: string;
  title: string;
  workouts: WorkoutItem[];
}

export interface WorkoutSession {
    id: string; // e.g., timestamp
    date: string; // ISO string
    exerciseName: string;
    duration: number; // in seconds
    reps: number;
    sets: number;
    feedbackCount: number;
}
