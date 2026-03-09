import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ProgressService } from '../../services/progress.service';
import { ProgressLog } from '../../models/progress-log';
import { HighlightCompleteDirective } from '../../directives/highlight-complete.directive';

@Component({
  selector: 'app-progress-tracker',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HighlightCompleteDirective],
  templateUrl: './progress-tracker.component.html',
  styleUrls: ['./progress-tracker.component.css']
})
export class ProgressTrackerComponent implements OnInit {
  progressLogs: ProgressLog[] = [];
  progressForm!: FormGroup;
  errorMessage = '';
  successMessage = '';

  constructor(
    private progressService: ProgressService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.progressForm = this.fb.group({
      workoutId: ['', [Validators.required, Validators.min(1)]],
      date: ['', Validators.required],
      caloriesBurned: ['', [Validators.required, Validators.min(1)]],
      completed: [false]
    });

    this.loadProgressLogs();
  }

  loadProgressLogs(): void {
    this.progressService.getProgressLogs().subscribe({
      next: (data) => {
        this.progressLogs = data;
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Failed to load progress logs';
      }
    });
  }

  onSubmit(): void {
    this.successMessage = '';
    this.errorMessage = '';

    if (this.progressForm.invalid) {
      this.progressForm.markAllAsTouched();
      return;
    }

    const newLog: ProgressLog = {
      id: Date.now(),
      userId: 1,
      workoutId: Number(this.progressForm.value.workoutId),
      date: this.progressForm.value.date,
      caloriesBurned: Number(this.progressForm.value.caloriesBurned),
      completed: this.progressForm.value.completed
    };

    this.progressService.addProgressLog(newLog).subscribe({
      next: () => {
        this.successMessage = 'Progress added successfully';
        this.progressForm.reset({
          workoutId: '',
          date: '',
          caloriesBurned: '',
          completed: false
        });
        this.loadProgressLogs();
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Failed to add progress log';
      }
    });
  }

  get f() {
    return this.progressForm.controls;
  }
}