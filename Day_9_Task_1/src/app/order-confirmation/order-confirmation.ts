import { Component, inject } from '@angular/core';
import { OrderConfirmationData } from '../models/product.model';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-order-confirmation',
  standalone: false,
  templateUrl: './order-confirmation.html',
  styleUrl: './order-confirmation.css',
})
export class OrderConfirmation {
  private cartService = inject(CartService);
  order: OrderConfirmationData | null = this.cartService.getLastOrder();
}
