import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Product } from './pages/product/product';
import { Contact } from './pages/contact/contact';
import { SingleProductPage } from './pages/single-product-page/single-product-page';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'product',
        component: Product
    },
    {
        path: 'contact',
        component: Contact
    },
    {
        path: 'product/:id',
        component: SingleProductPage    
    }
];
