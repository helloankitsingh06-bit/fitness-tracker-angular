import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ProgressLog } from '../models/progress-log';

@Injectable({
  providedIn: 'root'
})
export class ProgressService {
  private apiUrl = 'http://localhost:3000/progressLogs';

  constructor(private http: HttpClient) {}

  getProgressLogs(): Observable<ProgressLog[]> {
    return this.http.get<ProgressLog[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );
  }

  addProgressLog(log: ProgressLog): Observable<ProgressLog> {
    return this.http.post<ProgressLog>(this.apiUrl, log).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any) {
    console.error('ProgressService error:', error);
    return throwError(() => new Error('Failed to fetch or add progress logs.'));
  }
}