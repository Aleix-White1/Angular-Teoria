import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Signals } from './components/signals/signals';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'signals',
        component: Signals
    }
];
