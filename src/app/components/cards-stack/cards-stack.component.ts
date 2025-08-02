import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../card/card.component';
import { Card } from '../../shared/models/game.model';

@Component({
  selector: 'app-cards-stack',
  standalone: true,
  templateUrl: './cards-stack.component.html',
  imports: [
    CommonModule,
    CardComponent
  ]
})
export class CardsStackComponent {
  @Input() cards: Card[] = [];
  @Input() visibility: 'front' | 'back' = 'front'; // Definir tipo para 'front' o 'back'
}
