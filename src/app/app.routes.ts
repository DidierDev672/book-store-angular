import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard.component'),
    children: [
      {
        path: 'genre-all',
        title: 'Todos lis géneros literarios',
        loadComponent: () =>
          import('./dashboard/pages/genre-all/genre-all.component').then(
            (m) => m.GenreAllComponent
          ),
      },
      {
        path: '',
        redirectTo: 'genre-all',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full',
  },
];
