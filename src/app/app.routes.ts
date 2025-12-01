import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Cart } from './shared/components/cart/cart';
import { Product } from './features/product/product';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'cart', component: Cart },
  { path: 'product/:id', component: Product },
];
