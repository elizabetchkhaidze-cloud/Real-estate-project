import { Routes } from '@angular/router';
import { Page1 } from './pages/page1/page1';
import { Page2 } from './pages/page2/page2';
import { Page3 } from './pages/page3/page3';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { ForgotPassword } from './pages/forgot-password/forgot-password';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', component: Page1 },
  { path: 'properties', component: Page2, canActivate: [authGuard] },
  { path: 'services', component: Page3 },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'forgot-password', component: ForgotPassword },
  { path: '**', redirectTo: '' }
];