import { Routes } from '@angular/router';

import { HomeComponent } from './component/home-component/home-component';
import { Formulario } from './component/formulario/formulario';
import { Lista } from './component/lista/lista';

export const routes: Routes = [
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: 'cadastro',
        component: Formulario
    },
    {
        path: 'lista',
        component: Lista
    },
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    }
];