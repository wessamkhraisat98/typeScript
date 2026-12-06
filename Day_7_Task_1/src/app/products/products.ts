import { Component, OnInit, inject } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  private productService = inject(ProductService);
  products: Product[] = [];

  ngOnInit(): void {
    this.productService.getProductsObservable().subscribe(data => {
      this.products = data;
    });
  }

  getFinalPrice(product: Product): number {
    return product.price - (product.price * product.discount) / 100;
  }
}
