import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { WorkoutService } from '../../services/workout.service';
import { WorkoutPlan } from '../../models/workout-plan';

@Component({
  selector: 'app-workout-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './workout-detail.component.html',
  styleUrls: ['./workout-detail.component.css']
})
export class WorkoutDetailComponent implements OnInit {
  workout: WorkoutPlan | null = null;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private workoutService: WorkoutService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.workoutService.getWorkoutById(id).subscribe({
      next: (data) => {
        this.workout = data;
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Failed to load workout details';
      }
    });
  }
}