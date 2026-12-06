import { Component, OnInit, inject } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {
  private productService = inject(ProductService);

  categories: string[] = [
    'laptops',
    'smartphones',
    'accessories',
    'gaming',
    'home appliances',
  ];

  selectedCategory = 'laptops';
  allProducts: Product[] = [];
  filteredProducts: Product[] = [];

  ngOnInit(): void {
    this.productService.getProductsObservable().subscribe(data => {
      this.allProducts = data;
      this.selectCategory(this.selectedCategory);
    });
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.filteredProducts = this.allProducts.filter(p => p.category === category);
  }

  getCategoryCount(category: string): number {
    return this.allProducts.filter(p => p.category === category).length;
  }
}
