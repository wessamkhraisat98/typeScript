import { Component, OnInit, inject, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  categories = [
    { slug: 'laptops', label: 'Laptops' },
    { slug: 'smartphones', label: 'Smartphones' },
    { slug: 'tablets', label: 'Tablets' },
    { slug: 'mobile-accessories', label: 'Headphones & Accessories' },
    { slug: 'mens-watches', label: 'Smart & Wrist Watches' },
  ];

  selectedCategory = signal('laptops');
  products = signal<Product[]>([]);
  isLoading = signal(false);

  ngOnInit(): void {
    this.loadCategory(this.selectedCategory());
  }

  loadCategory(slug: string): void {
    this.selectedCategory.set(slug);
    this.isLoading.set(true);
    this.productService.getProductsByCategory(slug).subscribe({
      next: data => {
        this.products.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.products.set([]);
        this.isLoading.set(false);
      },
    });
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
}
