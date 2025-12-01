import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Api } from '../../core/services/api/api';
import { CommonModule } from '@angular/common';
import { ProductType } from '../../shared/components/products/types';
import { Navbar } from '../../shared/components/navbar/navbar';
import { CartService } from '../../core/services/cart/cart';

@Component({
  standalone: true,
  selector: 'app-product',
  templateUrl: './product.html',
  imports: [CommonModule, Navbar],
})
export class Product {
  id = signal<string>('');
  product = signal<ProductType | null>(null);
  private cartService = inject(CartService);

  constructor(private route: ActivatedRoute, private api: Api) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      this.id.set(params['id']);
      this.api.getSingleProduct(this.id()).subscribe((data) => {
        this.product.set(data);
      });
    });
  }

  addToCart(product: ProductType | null) {
    if (!product) return;
    this.cartService.add(product);
  }
}
