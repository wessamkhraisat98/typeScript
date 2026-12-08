import { Component, OnInit, inject, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private productService = inject(ProductService);

  welcomeHeading = 'welcome to electroshop';
  description =
    'Browse real electronic devices, compare prices, explore special offers, and place orders online.';

  products = signal<Product[]>([]);
  isLoading = signal(true);
  totalProducts = signal(0);
  availableProducts = signal(0);
  discountedProducts = signal(0);

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe({
      next: data => {
        this.products.set(data);
        this.totalProducts.set(data.length);
        this.availableProducts.set(data.filter(p => p.stock > 0).length);
        this.discountedProducts.set(data.filter(p => p.discountPercentage > 0).length);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      },
    });
  }
}
