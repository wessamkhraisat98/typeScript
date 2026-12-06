import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import {
  CartItem,
  OrderApiResponse,
  Product,
  ProductsResponse,
} from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);
  private baseUrl = 'https://dummyjson.com';

  private electronicsCategories = [
    'laptops',
    'smartphones',
    'tablets',
    'mobile-accessories',
  ];

  getAllProducts(): Observable<Product[]> {
    return this.http
      .get<ProductsResponse>(`${this.baseUrl}/products?limit=0`)
      .pipe(
        map(res =>
          res.products.filter(p => this.electronicsCategories.includes(p.category))
        )
      );
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/products/${id}`);
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http
      .get<ProductsResponse>(`${this.baseUrl}/products/category/${category}`)
      .pipe(map(res => res.products));
  }

  submitOrder(items: CartItem[]): Observable<OrderApiResponse> {
    const body = {
      userId: 1,
      products: items.map(item => ({
        id: item.product.id,
        quantity: item.quantity,
      })),
    };

    return this.http.post<OrderApiResponse>(`${this.baseUrl}/carts/add`, body);
  }
}
