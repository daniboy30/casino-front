import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  templateUrl: './card.component.html',
  imports: [NgIf],
})
export class CardComponent {
  @Input() valor: string = '';
  @Input() palo: string = '';
  @Input() side: 'front' | 'back' = 'front';

  getImageUrl(valor: string, palo: string): string {
    const paloMap: Record<string, string> = {
      'treboles': 'clubs',
      'diamantes': 'diamonds',
      'corazones': 'hearts',
      'picas': 'spades',
    };
    const faceMap: Record<string, string> = {
      'J': 'jack',
      'Q': 'queen',
      'K': 'king',
      'A': 'ace',
    };

    const valorKey = faceMap[valor] ? faceMap[valor] : valor;
    const paloKey = paloMap[palo?.toLowerCase?.()] || palo?.toLowerCase?.();

    return `/cards/${valorKey}_of_${paloKey}.png`;
  }
}
