import { Injectable } from '@angular/core';

//se agrego la interface
export interface Product
{
  id: number;
  nombre: string;
  descripcion: string;
  precio: number; 
  imagen: string;
}

@Injectable({
  providedIn: 'root'
})

export class Products {
  
  private products: Product[] = [
    {
      id: 1,
      nombre: 'Honda Transa LP',
      descripcion: 'Ideal para ciudad',
      precio: 6500,
      imagen: '/img/img-1.jpg'
    },
    {
      id: 2,
      nombre: 'Kawasaky 600',
      descripcion: 'Potente y elegante',
      precio: 9200,
      imagen: '/img/img-2.jpg'
    },
    {
      id: 3,
      nombre: 'Kawasaky KX 250',
      descripcion: 'Moderna y económica',
      precio: 3900,
      imagen: '/img/img-3.jpg'
    },
   {
      id: 4,
      nombre: 'Suzuki 1200',
      descripcion: 'Moderna y económica',
      precio: 13900,
      imagen: '/img/img-4.jpg'
   }
  ]
  constructor(){}
  getProducts(): Product[] {
    return this.products;
  }

}
