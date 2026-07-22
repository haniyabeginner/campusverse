import { Routes } from '@angular/router';
import { Landing } from './pages/landing/landing';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';

export const routes: Routes = [
  {
    path: '',
    component: Landing,
    title: 'CampusVerse | College Events'
  },
  {
    path: 'login',
    component: Login,
    title: 'Login | CampusVerse'
  },
  {
    path: 'register',
    component: Register,
    title: 'Register | CampusVerse'
  },
  {
    path: '**',
    redirectTo: ''
  }
];