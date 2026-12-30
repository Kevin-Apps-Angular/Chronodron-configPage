import { Routes } from '@angular/router';
import { Signin } from './features/signin/pages/signin/signin';

export const routes: Routes = [
    { path: 'signin', component: Signin },
    { path: '', redirectTo: 'signin', pathMatch: 'full' },
    { path: '**', redirectTo: 'signin' },
];
