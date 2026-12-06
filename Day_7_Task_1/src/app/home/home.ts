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

  welcomeHeading = 'welcome to electroshop';
  description = 'Your trusted online store for laptops, smartphones, gaming gear, and home appliances.';

  products: Product[] = [];
  totalProducts = 0;
  availableProducts = 0;
  discountedProducts = 0;

  ngOnInit(): void {
    this.productService.getProductsObservable().subscribe(data => {
      this.products = data;
      this.totalProducts = data.length;
      this.availableProducts = data.filter(p => p.isAvailable).length;
      this.discountedProducts = data.filter(p => p.discount > 0).length;
    });
  }
}
