import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-edit-product',
  standalone: false,
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.css',
})
export class EditProduct implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  productId = 0;

  title = '';
  description = '';
  price = 0;
  brand = '';
  category = '';
  stock = 0;
  discountPercentage = 0;
  thumbnail = '';

  isLoading = signal(true);
  isUpdating = signal(false);
  notFound = signal(false);
  successMessage = signal('');
  errorMessage = signal('');
  updatedProduct = signal<Product | null>(null);

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadProduct();
  }

  loadProduct(): void {
    this.isLoading.set(true);
    this.productService.getProductById(this.productId).subscribe({
      next: product => {
        this.title = product.title;
        this.description = product.description;
        this.price = product.price;
        this.brand = product.brand || '';
        this.category = product.category;
        this.stock = product.stock;
        this.discountPercentage = product.discountPercentage;
        this.thumbnail = product.thumbnail;
        this.isLoading.set(false);
      },
      error: () => {
        this.notFound.set(true);
        this.isLoading.set(false);
      },
    });
  }

  onUpdate(): void {
    this.successMessage.set('');
    this.errorMessage.set('');
    this.isUpdating.set(true);

    const updatedData: Partial<Product> = {
      title: this.title,
      description: this.description,
      price: Number(this.price),
      brand: this.brand,
      category: this.category,
      stock: Number(this.stock),
      discountPercentage: Number(this.discountPercentage),
      thumbnail: this.thumbnail,
    };

    this.productService.updateProduct(this.productId, updatedData).subscribe({
      next: response => {
        const merged: Product = {
          ...response,
          ...updatedData,
          id: this.productId,
        };
        this.updatedProduct.set(merged);
        this.successMessage.set('Product updated successfully!');
        this.isUpdating.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to update product. Please try again.');
        this.isUpdating.set(false);
      },
    });
  }
}
