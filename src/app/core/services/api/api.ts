import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductType } from '../../../shared/components/products/types';

@Injectable({
  providedIn: 'root',
})
export class Api {
  constructor(private http: HttpClient) {}

  getAllProducts() {
    return this.http.get<ProductType[]>('https://fakestoreapi.com/products');
  }

  getSingleProduct(id: string) {
    return this.http.get<ProductType>(`https://fakestoreapi.com/products/${id}`);
  }
}
