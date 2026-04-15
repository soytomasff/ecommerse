import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Productos</h2>

    <div *ngFor="let product of products" style="margin-bottom:15px;">
      
      <img [src]="product.image" width="150">

      <h3>{{ product.name }}</h3>
      <p>Precio: {{ product.price }}</p>

      <button (click)="addToCart(product)">
        Agregar al carrito
      </button>

    </div>
  `
})
export class ProductsComponent {

  constructor(private cartService: CartService) {}

  products = [
    {
      name: 'Laptop',
      price: 1500,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8'
    },
    {
      name: 'Mouse',
      price: 25,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3'
    },
    {
      name: 'Teclado',
      price: 50,
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c'
    }
  ];

  addToCart(product: any) {
    this.cartService.add(product);
  }
}