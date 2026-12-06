import { Component, OnInit, inject } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  styleUrl: './special-offers.css',
  templateUrl: './special-offers.html',
})
export class SpecialOffers implements OnInit {
  private productService = inject(ProductService);
  offerProducts: Product[] = [];

  ngOnInit(): void {
    this.productService.getProductsObservable().subscribe(data => {
      this.offerProducts = data.filter(p => p.discount > 0);
    });
  }

  getFinalPrice(product: Product): number {
    return product.price - (product.price * product.discount) / 100;
  }
}
