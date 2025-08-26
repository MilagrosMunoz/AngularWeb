import { Component } from '@angular/core';
import { Product } from '../../services/products'; //se importa la interface
import { Products } from '../../services/products'; //se importa la clase Products

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css'
})

//inyeccion de dependencia
export class Productos {
  productos: Product[] = [];
  constructor(private product: Products) {
    this.productos = this.product.getProducts();
  }
}
