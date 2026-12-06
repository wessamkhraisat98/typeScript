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
      name: 'laptop - gaming series',
      description: 'High performance gaming laptop with Core i7, 16GB RAM, and 512GB SSD storage.',
      price: 1000,
      category: 'laptops',
      image: 'images/laptop.jpg',
      isAvailable: true,
      discount: 20,
    },
    {
      id: 2,
      name: 'dell inspiron laptop',
      description: 'Lightweight everyday laptop suitable for students and office work with long battery life.',
      price: 680,
      category: 'laptops',
      image: 'images/laptop.jpg',
      isAvailable: true,
      discount: 10,
    },
    {
      id: 3,
      name: 'galaxy pro smartphone',
      description: 'Fast 5G smartphone featuring an AMOLED display and high resolution triple camera.',
      price: 520,
      category: 'smartphones',
      image: 'images/smartphone.jpg',
      isAvailable: true,
      discount: 15,
    },
    {
      id: 4,
      name: 'pixel lite smartphone',
      description: 'Clean Android smartphone with smooth screen and reliable all-day battery performance.',
      price: 340,
      category: 'smartphones',
      image: 'images/smartphone.jpg',
      isAvailable: false,
      discount: 0,
    },
    {
      id: 5,
      name: 'wireless headphones',
      description: 'Comfortable Bluetooth over-ear headphones with clear sound and active noise cancellation.',
      price: 120,
      category: 'accessories',
      image: 'images/headphones.jpg',
      isAvailable: true,
      discount: 10,
    },
    {
      id: 6,
      name: 'smart fitness watch',
      description: 'Water resistant smart watch with heart rate tracking, step counter, and notifications.',
      price: 180,
      category: 'accessories',
      image: 'images/smartwatch.jpg',
      isAvailable: true,
      discount: 25,
    },
    {
      id: 7,
      name: 'mechanical keyboard',
      description: 'Durable mechanical keyboard with blue switches and customizable RGB lighting.',
      price: 75,
      category: 'gaming',
      image: 'images/keyboard.jpg',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 8,
      name: 'rgb gaming mouse',
      description: 'High precision wired gaming mouse with adjustable DPI buttons and ergonomic grip.',
      price: 45,
      category: 'gaming',
      image: 'images/mouse.jpg',
      isAvailable: true,
      discount: 15,
    },
    {
      id: 9,
      name: '27 inch gaming monitor',
      description: 'Full HD 144Hz IPS gaming monitor with fast response time and thin bezels.',
      price: 260,
      category: 'gaming',
      image: 'images/monitor.jpg',
      isAvailable: false,
      discount: 20,
    },
    {
      id: 10,
      name: 'smart air purifier',
      description: 'Quiet home air purifier with HEPA filter for cleaner indoor air in bedrooms and living rooms.',
      price: 195,
      category: 'home appliances',
      image: 'images/monitor.jpg',
      isAvailable: true,
      discount: 10,
    },
    {
      id: 11,
      name: 'smart home tablet hub',
      description: '10-inch smart display tablet to control home appliances, lights, and daily reminders.',
      price: 290,
      category: 'home appliances',
      image: 'images/tablet.jpg',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 12,
      name: 'fast charging power bank',
      description: 'Compact 20000mAh power bank with dual USB-C ports for phones and accessories.',
      price: 40,
      category: 'accessories',
      image: 'images/smartwatch.jpg',
      isAvailable: false,
      discount: 5,
    },
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getProductsObservable(): Observable<Product[]> {
    return of(this.products);
  }
}
