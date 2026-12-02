import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-add-product',
  standalone: false,
  styleUrl: './add-product.css',
  templateUrl: './add-product.html',
})
export class AddProduct {
  private productService = inject(ProductService);
  private router = inject(Router);

  name: string = '';
  description: string = '';
  price: number = 0;
  category: string = 'Electronics';
  image: string = '';
  isAvailable: boolean = true;
  discount: number = 0;

  onSubmit(): void {
    const existingProducts = this.productService.getProducts();
    const newId =
      existingProducts.length > 0 ? Math.max(...existingProducts.map(p => p.id)) + 1 : 1;

    const newProduct: Product = {
      id: newId,
      name: this.name,
      description: this.description,
      price: Number(this.price),
      category: this.category,
      image: this.image || 'images/laptop.jpg',
      isAvailable: this.isAvailable,
      discount: Number(this.discount),
    };

    this.productService.addProduct(newProduct);
    this.router.navigate(['/products']);
  }
}
