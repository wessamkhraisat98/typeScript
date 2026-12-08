import { Component, OnInit, inject, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-management',
  standalone: false,
  templateUrl: './product-management.html',
  styleUrl: './product-management.css',
})
export class ProductManagement implements OnInit {
  private productService = inject(ProductService);

  products = signal<Product[]>([]);
  isLoading = signal(true);
  successMessage = signal('');
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading.set(true);
    this.productService.getAllProducts().subscribe({
      next: data => {
        this.products.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to load products.');
        this.isLoading.set(false);
      },
    });
  }

  deleteProduct(product: Product): void {
    const confirmed = confirm(
      `Are you sure you want to delete "${product.title}" (ID: ${product.id})?`
    );

    if (!confirmed) {
      return;
    }

    this.successMessage.set('');
    this.errorMessage.set('');

    this.productService.deleteProduct(product.id).subscribe({
      next: deleted => {
        this.products.update(list => list.filter(p => p.id !== product.id));
        this.successMessage.set(
          `Product "${deleted.title}" (ID: ${deleted.id}) was deleted successfully.`
        );
      },
      error: () => {
        this.errorMessage.set('Failed to delete the product. Please try again.');
      },
    });
  }
}
