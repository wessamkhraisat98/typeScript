import { Component, OnInit, inject } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private productService = inject(ProductService);

  storeName: string = 'ElectroShop';
  welcomeMessage: string = 'Welcome to ElectroShop';
  description: string =
    'We offer the best electronics, laptops, smartphones, and accessories at great prices.';

  featuredProducts: Product[] = [];
  totalProducts: number = 0;
  availableProducts: number = 0;

  ngOnInit(): void {
    this.productService.getProductsObservable().subscribe(products => {
      this.featuredProducts = products.slice(0, 3);
    });

    this.productService.getProductCount().subscribe(counts => {
      this.totalProducts = counts.total;
      this.availableProducts = counts.available;
    });
  }
}
