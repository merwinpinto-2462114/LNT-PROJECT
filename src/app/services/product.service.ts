import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private readonly products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      category: 'Electronics',
      price: 55000,
      description: 'High performance laptop with 16GB RAM and SSD storage.',
      image: 'Laptop.webp',
      stock: 10
    },
    {
      id: 2,
      name: 'Headphones',
      category: 'Accessories',
      price: 2000,
      description: 'Noise cancelling wireless headphones.',
      image: 'headphones.png',
      stock: 0
    },
    {
      id: 3,
      name: 'Smartphone',
      category: 'Electronics',
      price: 30000,
      description: 'Latest Android smartphone with AMOLED display.',
      image: 'mobile.jpg',
      stock: 15
    },
    {
      id: 4,
      name: 'Backpack',
      category: 'Bags',
      price: 1500,
      description: 'Water resistant laptop backpack.',
      image: 'bag.jpg',
      stock: 5
    },
    {
      id: 5,
      name: 'Game Controller',
      category: 'Gaming',
      price: 3500,
      description: 'Wireless gaming controller with vibration feedback and long battery life.',
      image: 'controller.jpg',
      stock: 12
    },
    {
      id: 6,
      name: 'Gaming Mouse & Keyboard',
      category: 'Gaming',
      price: 5000,
      description: 'RGB backlit mechanical keyboard with high precision gaming mouse.',
      image: 'kbg.jpg',
      stock: 8
    },
    {
      id: 7,
      name: 'Custom Gaming PC',
      category: 'Gaming',
      price: 125000,
      description: 'High-end custom gaming PC with RTX graphics, liquid cooling and RGB cabinet.',
      image: 'PC.webp',
      stock: 3
    },
    {
      id: 8,
      name: 'PlayStation 5',
      category: 'Gaming Console',
      price: 55000,
      description: 'Sony PlayStation 5 with ultra-fast SSD and next-gen gaming performance.',
      image: 'PS5.jpg',
      stock: 6
    }
  ];

  getProducts(): Observable<Product[]> {
    return of(this.products);
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }
}
