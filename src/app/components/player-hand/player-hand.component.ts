import { Component, Input } from '@angular/core';
import { NgForOf, NgStyle } from '@angular/common';
import { CardComponent } from '../card/card.component';

@Component({
  selector: 'app-player-hand',
  standalone: true,
  templateUrl: './player-hand.component.html',
  imports: [NgForOf, CardComponent, NgStyle],
})
export class PlayerHandComponent {
  @Input() player: any;
  @Input() isHost: boolean = false;
  @Input() isCurrentPlayer: boolean = false;
  @Input() roundStatus: 'in_progress' | 'ended' = 'in_progress';

  showFront(card: any): boolean {
    if (this.roundStatus === 'ended') return true;
    if (this.isHost) return true;
    if (this.isCurrentPlayer) return true;
    return false;
  }

  getCardOffsetX(i: number, total: number): string {
    const spread = 18;
    const width = 180;
    const cardsWidth = spread * (total - 1) + 70;
    const start = (width - cardsWidth) / 2;
    return `${start + i * spread}px`;
  }

  getCardOffsetY(i: number): string {
    return `${i * 12}px`;
  }
}
