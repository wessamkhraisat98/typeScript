import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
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

  private updatedProducts = new Map<number, Product>();
  private deletedIds = new Set<number>();

  getAllProducts(): Observable<Product[]> {
    return this.http
      .get<ProductsResponse>(`${this.baseUrl}/products?limit=0`)
      .pipe(
        map(res =>
          res.products
            .filter(
              p =>
                this.electronicsCategories.includes(p.category) &&
                !this.deletedIds.has(p.id)
            )
            .map(p => this.updatedProducts.get(p.id) ?? p)
        )
      );
  }

  getProductById(id: number): Observable<Product> {
    return this.http
      .get<Product>(`${this.baseUrl}/products/${id}`)
      .pipe(map(product => this.updatedProducts.get(id) ?? product));
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http
      .get<ProductsResponse>(`${this.baseUrl}/products/category/${category}`)
      .pipe(
        map(res =>
          res.products
            .filter(p => !this.deletedIds.has(p.id))
            .map(p => this.updatedProducts.get(p.id) ?? p)
        )
      );
  }

  updateProduct(id: number, updatedData: Partial<Product>): Observable<Product> {
    return this.http
      .put<Product>(`${this.baseUrl}/products/${id}`, updatedData)
      .pipe(
        tap(updated => {
          this.updatedProducts.set(id, { ...updated, ...updatedData, id });
        })
      );
  }

  deleteProduct(id: number): Observable<Product & { isDeleted: boolean }> {
    return this.http
      .delete<Product & { isDeleted: boolean }>(`${this.baseUrl}/products/${id}`)
      .pipe(
        tap(() => {
          this.deletedIds.add(id);
        })
      );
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
