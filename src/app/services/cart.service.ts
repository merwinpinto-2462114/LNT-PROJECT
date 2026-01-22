import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { CartItem } from '../models/cart-item';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cart: CartItem[] = [];
  private countSubject = new BehaviorSubject<number>(0);

  cartCount$ = this.countSubject.asObservable();

  addToCart(product: Product) {

    const existingItem = this.cart.find(item => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.cart.push({ product, quantity: 1 });
    }

    this.updateCount();
    console.log('CART:', this.cart);
  }

  getCartItems(): CartItem[] {
    return this.cart;
  }

  removeFromCart(product: Product) {
    this.cart = this.cart.filter(item => item.product.id !== product.id);
    this.updateCount();
  }

  clearCart() {
    this.cart = [];
    this.updateCount();
  }

  private updateCount() {
    const totalQty = this.cart.reduce((sum, item) => sum + item.quantity, 0);
    this.countSubject.next(totalQty);
  }
}
