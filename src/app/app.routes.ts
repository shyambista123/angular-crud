import { Routes } from '@angular/router';
import { PostDetails } from './components/post-details/post-details';
import { PageNotFound } from './components/page-not-found/page-not-found';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./components/post/post').then(m => m.PostComponent)
    },
    {
        path: 'posts',
        redirectTo: '/'
    },
    {
        path: 'post/:id',
        component: PostDetails
    },
    {
        path: '**',
        component: PageNotFound
    }
];
