import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Services } from './pages/services/services';
import { Contact } from './pages/contact/contact';
import { Blog } from './pages/blog/blog';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'nosotros', component: About},
    {path: 'servicios', component: Services},
    {path: 'contacto', component: Contact},
    {path: 'blog', component: Blog},
    {path: '**', component: NotFound}
];
