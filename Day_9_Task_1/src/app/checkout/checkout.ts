import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CartItem } from '../models/product.model';
import { CartService } from '../services/cart.service';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
  private cartService = inject(CartService);
  private productService = inject(ProductService);
  private router = inject(Router);

  customerName = '';
  email = '';
  phone = '';
  address = '';

  isSubmitting = signal(false);
  errorMessage = signal('');

  get items(): CartItem[] {
    return this.cartService.getItems();
  }

  get totalPrice(): number {
    return this.cartService.getGrandTotal();
  }

  placeOrder(): void {
    if (this.items.length === 0) {
      this.errorMessage.set('Your cart is empty.');
      return;
    }

    if (!this.customerName || !this.email || !this.phone || !this.address) {
      this.errorMessage.set('Please fill in all required fields.');
      return;
    }

    this.errorMessage.set('');
    this.isSubmitting.set(true);

    const orderedItems = this.items.map(item => ({ ...item }));
    const orderTotal = this.totalPrice;

    this.productService.submitOrder(orderedItems).subscribe({
      next: response => {
        this.cartService.setLastOrder({
          orderId: response.id,
          customerName: this.customerName,
          email: this.email,
          phone: this.phone,
          address: this.address,
          items: orderedItems,
          totalPrice: orderTotal,
        });
        this.cartService.clearCart();
        this.isSubmitting.set(false);
        this.router.navigate(['/order-confirmation']);
      },
      error: () => {
        this.errorMessage.set('Could not submit the order. Please try again.');
        this.isSubmitting.set(false);
      },
    });
  }
}
