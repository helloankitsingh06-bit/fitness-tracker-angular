import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { WorkoutService } from '../../services/workout.service';
import { WorkoutPlan } from '../../models/workout-plan';
import { WorkoutFilterPipe } from '../../pipes/workout-filter-pipe';

@Component({
  selector: 'app-workout-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, WorkoutFilterPipe],
  templateUrl: './workout-list.component.html',
  styleUrls: ['./workout-list.component.css']
})
export class WorkoutListComponent implements OnInit {
  workouts: WorkoutPlan[] = [];
  errorMessage = '';
  searchText = '';

  constructor(private workoutService: WorkoutService) {}

  ngOnInit(): void {
    this.workoutService.getWorkouts().subscribe({
      next: (data) => {
        this.workouts = data;
      },
      error: (error) => {
        console.error('Error:', error);
        this.errorMessage = 'Failed to load workouts';
      }
    });
  }
}