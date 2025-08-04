import { Component, Input } from '@angular/core';
import { CardComponent } from '../card/card.component';

@Component({
  selector: 'app-cards-stack',
  standalone: true,
  templateUrl: './cards-stack.component.html',
  imports: [CardComponent],
})
export class CardsStackComponent {
  @Input() cartas: any[] = [];
  @Input() visible: boolean = false;

  getCardSide(card: any): 'front' | 'back' {
    // Si la mano es visible y hay carta, muéstrala de frente, si es null o no visible, reverso
    return (this.visible && card && card.valor) ? 'front' : 'back';
  }
}
