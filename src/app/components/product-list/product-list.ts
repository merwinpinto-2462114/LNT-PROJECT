import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: 'product-list.html',
  styleUrls: ['product-list.css']
})
export class ProductListComponent implements OnInit {

  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.productService.getProducts().subscribe(data => {
      console.log('PRODUCTS LOADED:', data);   // 🔥 Debug log
      this.products = data;
    });
  }

  addToCart(product: Product) {

    // Safety check – if stock is zero, do nothing
    if (product.stock === 0) {
      this.snackBar.open(
        product.name + ' is out of stock ❌',
        'OK',
        {
          duration: 2500,
          horizontalPosition: 'right',
          verticalPosition: 'bottom',
          panelClass: ['error-snackbar']
        }
      );
      return;
    }

    // Add product to cart
    this.cartService.addToCart(product);

    // Show success snackbar 🟢
    this.snackBar.open(
      product.name + ' added to cart 🛒',
      'OK',
      {
        duration: 2500,
        horizontalPosition: 'right',
        verticalPosition: 'bottom',
        panelClass: ['success-snackbar']
      }
    );
  }

}
