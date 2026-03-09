import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { WorkoutPlan } from '../models/workout-plan';

@Injectable({
  providedIn: 'root'
})
export class WorkoutService {
  private apiUrl = 'http://localhost:3000/workouts';

  constructor(private http: HttpClient) {}

  getWorkouts(): Observable<WorkoutPlan[]> {
    return this.http.get<WorkoutPlan[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  getWorkoutById(id: number): Observable<WorkoutPlan> {
    return this.http.get<WorkoutPlan>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any) {
    console.error('WorkoutService error:', error);
    return throwError(() => new Error('Failed to fetch workout data.'));
  }
}