import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Userlist } from './user/userlist/userlist';
import { NotFound } from './not-found/not-found';
import { Userdtl } from './user/userdtl/userdtl';
import { ComA } from './content/com-a/com-a';
import { ComB } from './content/com-b/com-b';
import { authGuard } from './auth-guard';
import { Login } from './login/login';
import { AddUser } from './user/add-user/add-user';
import { Products } from './products/products';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'home',
    component: Home,
    canActivate: [authGuard],
    children: [
      { path: 'coma', component: ComA },
      { path: 'comb', component: ComB },
    ],
  },
  { path: 'products', component: Products, canActivate: [authGuard] },
  { path: 'users', component: Userlist, canActivate: [authGuard] },
  { path: 'userdtl/:id', component: Userdtl, canActivate: [authGuard] },
  { path: 'lazy', loadComponent: () => import('./lazy/lazy').then((m) => m.Lazy), canActivate: [authGuard] },
  { path: 'coma', component: ComA, canActivate: [authGuard] },
  { path: 'login', component: Login },
  { path: 'adduser', component: AddUser, canActivate: [authGuard] },
  { path: '**', component: NotFound },
];
