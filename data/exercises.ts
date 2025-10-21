
import { Exercise } from '../types';

export const exercises: Exercise[] = [
  // Gym Exercises (Sample)
  { name: 'Barbell Bench Press', category: 'Gym', muscleGroup: 'Chest', description: 'The king of upper body exercises.', image: 'https://picsum.photos/seed/benchpress/400/300', video: 'https://videos.pexels.com/video-files/6456143/6456143-sd_640_360_25fps.mp4' },
  { name: 'Deadlift', category: 'Gym', muscleGroup: 'Full Body', description: 'A compound lift for overall strength.', image: 'https://picsum.photos/seed/deadlift/400/300', video: 'https://videos.pexels.com/video-files/7579828/7579828-sd_640_360_30fps.mp4' },
  { name: 'Barbell Squat', category: 'Gym', muscleGroup: 'Legs', description: 'Fundamental for lower body strength.', image: 'https://picsum.photos/seed/squat/400/300', video: 'https://videos.pexels.com/video-files/6455979/6455979-sd_640_360_25fps.mp4' },
  { name: 'Overhead Press', category: 'Gym', muscleGroup: 'Shoulders', description: 'Builds shoulder strength and stability.', image: 'https://picsum.photos/seed/ohp/400/300', video: 'https://videos.pexels.com/video-files/6456303/6456303-sd_640_360_25fps.mp4' },
  { name: 'Pull-ups', category: 'Gym', muscleGroup: 'Back', description: 'Develops upper back and bicep strength.', image: 'https://picsum.photos/seed/pullups/400/300', video: 'https://videos.pexels.com/video-files/4761404/4761404-sd_640_360_30fps.mp4' },
  { name: 'Dumbbell Rows', category: 'Gym', muscleGroup: 'Back', description: 'Targets the lats and upper back muscles.', image: 'https://picsum.photos/seed/dbrows/400/300', video: 'https://videos.pexels.com/video-files/8038318/8038318-sd_640_360_25fps.mp4' },
  { name: 'Leg Press', category: 'Gym', muscleGroup: 'Legs', description: 'A machine-based alternative to squats.', image: 'https://picsum.photos/seed/legpress/400/300', video: 'https://videos.pexels.com/video-files/6455981/6455981-sd_640_360_25fps.mp4' },
  { name: 'Lat Pulldown', category: 'Gym', muscleGroup: 'Back', description: 'Simulates a pull-up using a machine.', image: 'https://picsum.photos/seed/latpulldown/400/300', video: 'https://videos.pexels.com/video-files/6456203/6456203-sd_640_360_25fps.mp4' },
  { name: 'Bicep Curls', category: 'Gym', muscleGroup: 'Arms', description: 'Isolates and builds the bicep muscles.', image: 'https://picsum.photos/seed/bicepcurls/400/300', video: 'https://videos.pexels.com/video-files/6456291/6456291-sd_640_360_25fps.mp4' },
  { name: 'Tricep Pushdowns', category: 'Gym', muscleGroup: 'Arms', description: 'Targets the tricep muscles using a cable machine.', image: 'https://picsum.photos/seed/triceppushdown/400/300', video: 'https://videos.pexels.com/video-files/6456201/6456201-sd_640_360_25fps.mp4' },
  
  // Home Exercises (Sample)
  { name: 'Push-ups', category: 'Home', muscleGroup: 'Chest', description: 'A classic bodyweight exercise for the upper body.', image: 'https://picsum.photos/seed/pushups/400/300', video: 'https://videos.pexels.com/video-files/3847846/3847846-sd_640_360_25fps.mp4' },
  { name: 'Bodyweight Squats', category: 'Home', muscleGroup: 'Legs', description: 'Builds lower body strength with no equipment.', image: 'https://picsum.photos/seed/bodysquat/400/300', video: 'https://videos.pexels.com/video-files/4754009/4754009-sd_640_360_30fps.mp4' },
  { name: 'Plank', category: 'Home', muscleGroup: 'Core', description: 'An isometric exercise to strengthen the core.', image: 'https://picsum.photos/seed/plank/400/300', video: 'https://videos.pexels.com/video-files/4754013/4754013-sd_640_360_30fps.mp4' },
  { name: 'Lunges', category: 'Home', muscleGroup: 'Legs', description: 'Improves balance and strengthens legs and glutes.', image: 'https://picsum.photos/seed/lunges/400/300', video: 'https://videos.pexels.com/video-files/5844838/5844838-sd_640_360_25fps.mp4' },
  { name: 'Burpees', category: 'Home', muscleGroup: 'Full Body', description: 'A full-body exercise for cardio and strength.', image: 'https://picsum.photos/seed/burpees/400/300', video: 'https://videos.pexels.com/video-files/4753997/4753997-sd_640_360_30fps.mp4' },
  { name: 'Crunches', category: 'Home', muscleGroup: 'Core', description: 'A popular exercise to target the abdominal muscles.', image: 'https://picsum.photos/seed/crunches/400/300', video: 'https://videos.pexels.com/video-files/8038317/8038317-sd_640_360_25fps.mp4' },
  { name: 'Jumping Jacks', category: 'Home', muscleGroup: 'Cardio', description: 'A simple and effective cardio warm-up.', image: 'https://picsum.photos/seed/jumpingjacks/400/300', video: 'https://videos.pexels.com/video-files/4754021/4754021-sd_640_360_30fps.mp4' },
  { name: 'Glute Bridges', category: 'Home', muscleGroup: 'Glutes', description: 'Activates and strengthens the gluteal muscles.', image: 'https://picsum.photos/seed/glutebridge/400/300', video: 'https://videos.pexels.com/video-files/4753989/4753989-sd_640_360_30fps.mp4' },
  { name: 'Dips (using chair)', category: 'Home', muscleGroup: 'Arms', description: 'Targets the triceps using a sturdy chair or bench.', image: 'https://picsum.photos/seed/dips/400/300', video: 'https://videos.pexels.com/video-files/4753995/4753995-sd_640_360_30fps.mp4' },
  { name: 'Mountain Climbers', category: 'Home', muscleGroup: 'Core', description: 'A dynamic exercise that boosts cardio and core strength.', image: 'https://picsum.photos/seed/mountainclimbers/400/300', video: 'https://videos.pexels.com/video-files/4754016/4754016-sd_640_360_30fps.mp4' },
];

export const workoutPlan = [
    { day: 'Monday', title: 'Upper Body Strength', workouts: [ { exercise: exercises[0], sets: 3, reps: '8-10' }, { exercise: exercises[4], sets: 3, reps: 'As many as possible' }, { exercise: exercises[3], sets: 3, reps: '8-12' } ] },
    { day: 'Tuesday', title: 'Lower Body Power', workouts: [ { exercise: exercises[2], sets: 3, reps: '8-10' }, { exercise: exercises[6], sets: 3, reps: '10-15' }, { exercise: exercises[13], sets: 3, reps: '15 per leg' } ] },
    { day: 'Wednesday', title: 'Active Recovery / Home Core', workouts: [ { exercise: exercises[12], sets: 3, reps: '60s' }, { exercise: exercises[15], sets: 3, reps: '20' }, { exercise: exercises[18], sets: 3, reps: '15' } ] },
    { day: 'Thursday', title: 'Back and Biceps', workouts: [ { exercise: exercises[1], sets: 1, reps: '5 (heavy)' }, { exercise: exercises[5], sets: 3, reps: '10-12' }, { exercise: exercises[8], sets: 3, reps: '12-15' } ] },
    { day: 'Friday', title: 'Full Body HIIT (Home)', workouts: [ { exercise: exercises[14], sets: 5, reps: '10' }, { exercise: exercises[16], sets: 5, reps: '30' }, { exercise: exercises[19], sets: 5, reps: '45s' } ] },
    { day: 'Saturday', title: 'Shoulders and Triceps', workouts: [ { exercise: exercises[3], sets: 4, reps: '10' }, { exercise: exercises[9], sets: 3, reps: '12-15' }, { exercise: exercises[10], sets: 3, reps: '10-12' } ] },
    { day: 'Sunday', title: 'Rest Day', workouts: [] },
];