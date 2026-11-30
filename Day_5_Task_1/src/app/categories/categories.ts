import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {
  isLoading: boolean = true;
  selectedCategory: string = 'All Products';
  categories: { name: string; description: string }[] = [];

  ngOnInit() {
    setTimeout(() => {
      this.categories = [
        {
          name: 'All Products',
          description: 'Browse all available items in ElectroShop.',
        },
        {
          name: 'Electronics',
          description: 'Laptops, smartphones, tablets, and monitors.',
        },
        {
          name: 'Accessories',
          description: 'Headphones, smart watches, keyboards, and mice.',
        },
      ];
      this.isLoading = false;
    }, 1500);
  }
}
