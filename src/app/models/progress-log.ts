export interface ProgressLog {
  id: number;
  userId: number;
  workoutId: number;
  date: string;
  caloriesBurned: number;
  completed: boolean;
}