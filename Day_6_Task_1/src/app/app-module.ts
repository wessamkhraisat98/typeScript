import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './header/header';
import { Navbar } from './navbar/navbar';
import { ProductDetails } from './product-details/product-details';
import { Footer } from './footer/footer';
import { ShpopingCart } from './shpoping-cart/shpoping-cart';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { NotFound } from './not-found/not-found';
import { AddProduct } from './add-product/add-product';

@NgModule({
  declarations: [
    App,
    Header,
    Navbar,
    ProductDetails,
    Footer,
    ShpopingCart,
    Home,
    Products,
    Categories,
    NotFound,
    AddProduct,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
