import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent {

  name: string = '';
  price: number = 0;

  @Output() productCreated = new EventEmitter<{ name: string; price: number }>();

  addProduct() {

    if (this.name.trim() === '' || this.price <= 0) {
      return;
    }

    this.productCreated.emit({
      name: this.name,
      price: this.price
    });

    this.name = '';
    this.price = 0;
  }
}
