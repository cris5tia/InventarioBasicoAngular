import { Component } from '@angular/core';
import { Product } from './interfaces/Product.interface';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  products: Product[] = [];
  nextId: number = 1;

  addProduct(product: { name: string; price: number }) {

    const newProduct: Product = {
      id: this.nextId++,
      name: product.name,
      price: product.price
    };

    this.products.push(newProduct);
  }

  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
  }

  get totalPrice(): number {
    return this.products.reduce((sum, p) => sum + p.price, 0);
  }
}
