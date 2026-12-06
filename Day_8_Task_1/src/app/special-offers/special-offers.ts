import { Component, OnInit, inject, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  styleUrl: './special-offers.css',
  templateUrl: './special-offers.html',
})
export class SpecialOffers implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  offerProducts = signal<Product[]>([]);
  isLoading = signal(true);

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe({
      next: data => {
        this.offerProducts.set(data.filter(p => p.discountPercentage > 0));
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }

  getDiscountedPrice(product: Product): number {
    return product.price - (product.price * product.discountPercentage) / 100;
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
}
