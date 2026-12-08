import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './header/header';
import { Navbar } from './navbar/navbar';
import { ProductDetails } from './product-details/product-details';
import { Footer } from './footer/footer';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { SpecialOffers } from './special-offers/special-offers';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { OrderConfirmation } from './order-confirmation/order-confirmation';
import { NotFound } from './not-found/not-found';
import { ProductManagement } from './product-management/product-management';
import { EditProduct } from './edit-product/edit-product';

@NgModule({
  declarations: [
    App,
    Header,
    Navbar,
    ProductDetails,
    Footer,
    Home,
    Products,
    Categories,
    SpecialOffers,
    Cart,
    Checkout,
    OrderConfirmation,
    NotFound,
    ProductManagement,
    EditProduct,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideHttpClient(withFetch()),
  ],
  bootstrap: [App],
})
export class AppModule {}
