import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../interfaces/Product.interface';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent {

  @Input() products: Product[] = [];
  @Output() productDeleted = new EventEmitter<number>();

  delete(id: number) {
    this.productDeleted.emit(id);
  }
}
