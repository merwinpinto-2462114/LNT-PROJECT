import { Routes } from '@angular/router';
import { ProductListComponent } from './components/product-list/product-list';
import { ShoppingCartComponent } from './components/shopping-cart/shopping-cart';
import { ProductDetailComponent } from './components/product-detail/product-detail';

export const routes: Routes = [
  { path: '', component: ProductListComponent },

  { path: 'product/:id', component: ProductDetailComponent },

  { path: 'cart', component: ShoppingCartComponent }
];