import { Component } from '@angular/core';
import { ProductCardComponent } from '../product-card/product-card.component';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
  standalone: true
})
export class ProductListComponent {
    product = [
      {name: 'Laptop', price: 100},
      {name: 'Smartphone', price: 200},
      {name: 'Tablet', price: 50}
    ]

    onBuyProduct(productName: string){
      alert(`You bought: ${productName}`); 
    }
}
