import { Routes } from '@angular/router';
import { ProductsComponent } from './pages/products/products';
import { Car } from './pages/car/car';
import { Favorite } from './pages/favorite/favorite';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductsComponent },
  { path: 'car', component: Car },
  { path: 'favorite', component: Favorite }
];