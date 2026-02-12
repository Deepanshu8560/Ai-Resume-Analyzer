import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./features/landing-page/landing-page.component').then(m => m.LandingPageComponent)
    },
    {
        path: 'wizard',
        loadComponent: () => import('./features/resume-upload/resume-upload.component').then(m => m.ResumeUploadComponent)
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
    },
    {
        path: '**',
        redirectTo: 'wizard'
    }
];
