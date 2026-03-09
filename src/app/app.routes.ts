import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/home/home.component').then(m => m.Home)
  },
  {
    path: 'workouts',
    loadComponent: () =>
      import('./components/workout-list/workout-list.component').then(m => m.WorkoutListComponent)
  },
  {
    path: 'workout/:id',
    loadComponent: () =>
      import('./components/workout-detail/workout-detail.component').then(m => m.WorkoutDetailComponent)
  },
  {
    path: 'progress',
    loadComponent: () =>
      import('./components/progress-tracker/progress-tracker.component').then(m => m.ProgressTrackerComponent)
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./components/profile/profile.component').then(m => m.ProfileComponent),
    children: [
      {
        path: 'info',
        loadComponent: () =>
          import('./components/profile-info/profile-info.component').then(m => m.ProfileInfo)
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./components/profile-settings/profile-settings.component').then(m => m.ProfileSettings)
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];