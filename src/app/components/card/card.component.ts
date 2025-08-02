import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Card } from '../../shared/models/game.model';

@Component({
  selector: 'app-card',
  standalone: true,
  templateUrl: './card.component.html',
  imports: [CommonModule]
})
export class CardComponent {
  @Input() card!: Card;
  @Input() side: 'front' | 'back' = 'front';

  getCardImage(): string {
    return `assets/cards/${this.card.valor}_${this.card.palo}.png`;
  }
}
