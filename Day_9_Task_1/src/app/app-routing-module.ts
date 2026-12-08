import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { ProductDetails } from './product-details/product-details';
import { SpecialOffers } from './special-offers/special-offers';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { OrderConfirmation } from './order-confirmation/order-confirmation';
import { ProductManagement } from './product-management/product-management';
import { EditProduct } from './edit-product/edit-product';
import { NotFound } from './not-found/not-found';

const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'products', component: Products },
  { path: 'categories', component: Categories },
  { path: 'products/:id', component: ProductDetails },
  { path: 'special-offers', component: SpecialOffers },
  { path: 'cart', component: Cart },
  { path: 'checkout', component: Checkout },
  { path: 'order-confirmation', component: OrderConfirmation },
  { path: 'product-management', component: ProductManagement },
  { path: 'product-management/edit/:id', component: EditProduct },
  { path: '**', component: NotFound },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
