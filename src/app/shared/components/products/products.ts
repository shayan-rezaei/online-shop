import { Component, signal } from '@angular/core';
import { Api } from '../../../core/services/api/api';
import { ProductType } from './types';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products = signal<ProductType[]>([]);
  value = signal<string>('all');

  constructor(private api: Api) {}

  ngOnInit() {
    this.api.getAllProducts().subscribe((data) => {
      this.products.set(data);
    });
  }
}
