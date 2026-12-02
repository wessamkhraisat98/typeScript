import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      description: 'Dell Laptop, Core i7, 16GB RAM, 512GB SSD',
      price: 850,
      category: 'Electronics',
      image: 'images/laptop.jpg',
      isAvailable: true,
      discount: 15,
    },
    {
      id: 2,
      name: 'Smartphone',
      description: 'Latest 5G smartphone with AMOLED display',
      price: 450,
      category: 'Electronics',
      image: 'images/smartphone.jpg',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 3,
      name: 'Headphones',
      description: 'Wireless Bluetooth headphones with noise cancellation',
      price: 120,
      category: 'Accessories',
      image: 'images/headphones.jpg',
      isAvailable: false,
      discount: 10,
    },
    {
      id: 4,
      name: 'Smart Watch',
      description: 'Fitness smart watch with heart rate monitor',
      price: 180,
      category: 'Accessories',
      image: 'images/smartwatch.jpg',
      isAvailable: true,
      discount: 20,
    },
    {
      id: 5,
      name: 'Tablet',
      description: '10-inch tablet for study and entertainment',
      price: 300,
      category: 'Electronics',
      image: 'images/tablet.jpg',
      isAvailable: false,
      discount: 5,
    },
    {
      id: 6,
      name: 'Keyboard',
      description: 'Mechanical keyboard with backlight',
      price: 65,
      category: 'Accessories',
      image: 'images/keyboard.jpg',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 7,
      name: 'Gaming Mouse',
      description: 'High precision RGB gaming mouse',
      price: 45,
      category: 'Accessories',
      image: 'images/mouse.jpg',
      isAvailable: true,
      discount: 10,
    },
    {
      id: 8,
      name: 'Monitor',
      description: '24-inch Full HD IPS monitor',
      price: 220,
      category: 'Electronics',
      image: 'images/monitor.jpg',
      isAvailable: false,
      discount: 0,
    },
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }

  addProduct(product: Product): void {
    this.products.push(product);
  }

  updateProduct(id: number, updatedProduct: Product): void {
    const index = this.products.findIndex(product => product.id === id);
    if (index !== -1) {
      this.products[index] = updatedProduct;
    }
  }

  deleteProduct(id: number): void {
    this.products = this.products.filter(product => product.id !== id);
  }

  getProductsObservable(): Observable<Product[]> {
    return of(this.products);
  }

  getProductCount(): Observable<{ total: number; available: number }> {
    const total = this.products.length;
    const available = this.products.filter(product => product.isAvailable).length;
    return of({ total, available });
  }
}
