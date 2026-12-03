import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    title: 'HISTree — Enterprise Hospital Login',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'launchpad',
    title: 'HISTree — Enterprise Launchpad',
    loadComponent: () => import('./pages/launchpad/launchpad').then((m) => m.Launchpad),
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
