import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  storeName: string = 'ElectroShop';
  welcomeMessage: string = 'Welcome to ElectroShop';
  description: string =
    'We offer the best electronics, laptops, smartphones, and accessories at great prices.';
}
