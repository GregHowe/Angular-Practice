import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
  standalone: true
})
export class ProductCardComponent {
    @Input() name!: string;
    @Input() price!: number;
    @Output() buy = new EventEmitter<string>();

    onBuy(){
      this.buy.emit(this.name);
    }

}
