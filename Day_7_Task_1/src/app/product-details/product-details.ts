import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  productId = 0;
  product: Product | undefined;

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.productService.getProductById(this.productId);
  }

  getDiscountAmount(product: Product): number {
    return (product.price * product.discount) / 100;
  }

  getFinalPrice(product: Product): number {
    return product.price - this.getDiscountAmount(product);
  }
}
