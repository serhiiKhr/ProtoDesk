import { Routes } from '@angular/router';

import { Home, Settings } from "@pages";

export const routes: Routes = [
    {
        path: '',             // main page
        component: Home
    },
    {
        path: 'settings',
        component: Settings
    },
    {
        path: '**',           // rest
        redirectTo: '',       // redirect to main page
        pathMatch: 'full'
    }
];
