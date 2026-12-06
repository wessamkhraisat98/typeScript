import { Component, inject } from '@angular/core';
import { CartItem } from '../models/product.model';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  private cartService = inject(CartService);

  get items(): CartItem[] {
    return this.cartService.getItems();
  }

  get grandTotal(): number {
    return this.cartService.getGrandTotal();
  }

  getSubtotal(item: CartItem): number {
    return this.cartService.getItemSubtotal(item);
  }

  increase(productId: number): void {
    this.cartService.increaseQuantity(productId);
  }

  decrease(productId: number): void {
    this.cartService.decreaseQuantity(productId);
  }

  remove(productId: number): void {
    this.cartService.removeItem(productId);
  }
}
