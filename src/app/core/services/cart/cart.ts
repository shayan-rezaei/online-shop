import { effect, Injectable, signal } from '@angular/core';
import { ProductType } from '../../../shared/components/products/types';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cart = signal<(ProductType & { qty: number })[]>(
    JSON.parse(localStorage.getItem('cart') || '[]')
  );

  constructor() {
    effect(() => {
      localStorage.setItem('cart', JSON.stringify(this.cart()));
    });
  }

  add(product: ProductType) {
    this.cart.update((items) =>
      items.some((p) => p.id === product.id)
        ? items.map((p) => (p.id === product.id ? { ...p, qty: p.qty + 1 } : p))
        : [...items, { ...product, qty: 1 }]
    );
  }

  remove(productId: number) {
    this.cart.update((items) =>
      items.map((p) => (p.id === productId ? { ...p, qty: p.qty - 1 } : p)).filter((p) => p.qty > 0)
    );
  }
}
