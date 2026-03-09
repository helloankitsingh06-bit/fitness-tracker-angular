import { Pipe, PipeTransform } from '@angular/core';
import { WorkoutPlan } from '../models/workout-plan';

@Pipe({
  name: 'workoutFilter',
  standalone: true
})
export class WorkoutFilterPipe implements PipeTransform {
  transform(workouts: WorkoutPlan[], searchText: string): WorkoutPlan[] {
    if (!workouts || !searchText) {
      return workouts;
    }

    return workouts.filter(workout =>
      workout.category.toLowerCase().includes(searchText.toLowerCase())
    );
  }
}