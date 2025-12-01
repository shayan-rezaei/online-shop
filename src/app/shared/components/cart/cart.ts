import { Component, computed, inject, signal } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart/cart';
import { ProductType } from '../products/types';

@Component({
  selector: 'app-cart',
  imports: [Navbar, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  private cartService = inject(CartService);
  cartItems = computed(() => this.cartService.cart());
  price = signal<number>(0);

  totalPrice = computed(() =>
    Number(
      this.cartItems()
        .reduce((sum, item) => sum + item.price * (item.qty || 1), 0)
        .toFixed(2)
    )
  );

  addToCart(product: ProductType | null) {
    if (!product) return;
    this.cartService.add(product);
  }

  removeFromCart(productId: number) {
    if (!productId) return;
    this.cartService.remove(productId);
  }
}
