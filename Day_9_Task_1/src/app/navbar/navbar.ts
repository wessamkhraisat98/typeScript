import { Component, inject } from '@angular/core';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: false,
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  private cartService = inject(CartService);

  get cartCount(): number {
    return this.cartService.getTotalCount();
  }
}
