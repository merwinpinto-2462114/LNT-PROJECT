import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { CartService } from '../../services/cart.service';
import { CheckoutSuccessComponent } from '../checkout-success/checkout-success';
import { CartItem } from '../../models/cart-item';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatSnackBarModule,
    MatDialogModule
  ],
  templateUrl: './shopping-cart.html',
  styleUrls: ['./shopping-cart.css']
})
export class ShoppingCartComponent implements OnInit {

  cartItems: CartItem[] = [];
  checkoutForm!: FormGroup;

  constructor(
    private cartService: CartService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.cartItems = this.cartService.getCartItems();

    this.checkoutForm = this.fb.group({
      name: [''],
      email: [''],
      address: ['']
    });
  }

  removeItem(item: CartItem) {
    this.cartService.removeFromCart(item.product);
    this.cartItems = this.cartService.getCartItems();
  }

  getTotalPrice(): number {
    return this.cartItems.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  }

  checkout() {

    if (this.cartItems.length === 0) {
      this.snackBar.open('Cart is empty 🛒', 'OK', {
        duration: 2000,
        horizontalPosition: 'right',
        verticalPosition: 'bottom'
      });
      return;
    }

    this.dialog.open(CheckoutSuccessComponent, {
      width: '350px',
      disableClose: true
    });

    this.cartService.clearCart();
    this.cartItems = [];

    this.checkoutForm.reset();
  }

}
