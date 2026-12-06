import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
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
import { NotFound } from './not-found/not-found';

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
    NotFound,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
