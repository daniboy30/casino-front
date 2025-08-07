import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layouts/guest-layout').then((m) => m.GuestLayout),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/landing/landing').then((m) => m.Landing),
      },
      {
        path: 'login',
        loadComponent: () =>
          import('./pages/login/login').then((m) => m.Login),
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./pages/register/register').then((m) => m.Register),
      },
    ],
  },
  {
    path: '',
    loadComponent: () =>
      import('./layouts/auth-layout').then((m) => m.AuthLayout),
    canActivate: [AuthGuard],
    children: [
      {
        path: 'lobby',
        loadComponent: () =>
          import('./pages/lobby/lobby').then((m) => m.Lobby),
      },
      {
        path: 'room/:id',
        loadComponent: () =>
          import('./layouts/game-layout').then((m) => m.GameLayout),
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./pages/room/room').then((m) => m.Room),
          }
        ]
      },
      {
        path: 'game/:id',
        loadComponent: () =>
          import('./layouts/game-layout').then((m) => m.GameLayout),
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./pages/game/game').then((m) => m.GameComponent),
          }
        ]
      },
    ],
  },

  // fallback
  { path: '**', redirectTo: '', pathMatch: 'full' },
];
