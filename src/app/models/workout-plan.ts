import { Exercise } from './exercise';

export interface WorkoutPlan {
  id: number;
  title: string;
  category: string;
  difficulty: string;
  duration: number;
  exercises: Exercise[];
}