import { Injectable, signal } from '@angular/core';
import { CartItem, OrderConfirmationData, Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private items = signal<CartItem[]>([]);
  private lastOrder: OrderConfirmationData | null = null;

  getItems(): CartItem[] {
    return this.items();
  }

  addToCart(product: Product): void {
    this.items.update(current => {
      const existing = current.find(item => item.product.id === product.id);
      if (existing) {
        return current.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...current, { product, quantity: 1 }];
    });
  }

  increaseQuantity(productId: number): void {
    this.items.update(current =>
      current.map(item =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  decreaseQuantity(productId: number): void {
    this.items.update(current =>
      current.map(item =>
        item.product.id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  }

  removeItem(productId: number): void {
    this.items.update(current => current.filter(i => i.product.id !== productId));
  }

  getItemSubtotal(item: CartItem): number {
    return item.product.price * item.quantity;
  }

  getGrandTotal(): number {
    return this.items().reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
  }

  getTotalCount(): number {
    return this.items().reduce((sum, item) => sum + item.quantity, 0);
  }

  clearCart(): void {
    this.items.set([]);
  }

  setLastOrder(order: OrderConfirmationData): void {
    this.lastOrder = order;
  }

  getLastOrder(): OrderConfirmationData | null {
    return this.lastOrder;
  }
}
