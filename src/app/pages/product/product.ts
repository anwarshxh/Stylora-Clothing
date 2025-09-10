import { Component } from '@angular/core';
import { Cards } from "./cards/cards";
import { Api } from '../../api';

@Component({
  selector: 'app-product',
  imports: [Cards],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {
  constructor(private api: Api) {}
  items: any[] = [];
  ngOnInit() {
    this.api.getClothingProductsCombined().then(products => this.items = products);
  }

}
