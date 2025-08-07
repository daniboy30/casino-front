import { Component, Input } from '@angular/core';
import { NgForOf, NgStyle } from '@angular/common';
import { CardComponent } from '../card/card.component';

@Component({
  selector: 'app-player-hand',
  standalone: true,
  templateUrl: './player-hand.component.html',
  imports: [NgForOf, NgStyle, CardComponent],
})
export class PlayerHandComponent {
  @Input() player: any;
  @Input() isHost: boolean = false;
  @Input() isCurrentPlayer: boolean = false;
  @Input() roundStatus: 'in_progress' | 'ended' = 'in_progress';

  showFront(card: any): boolean {
    // Mostrar todas las cartas boca arriba si:
    // 1. La ronda ha terminado (para ver resultados)
    // 2. Es el jugador actual (siempre puedes ver tus propias cartas)
    // 3. Eres el anfitrión (puedes ver todas las cartas para supervisar)
    if (this.roundStatus === 'ended') return true;
    if (this.isCurrentPlayer) return true;
    if (this.isHost) return true;
    
    // Si no es el jugador actual ni el anfitrión, mostrar cartas boca abajo
    return false;
  }

  getCardOffsetX(i: number, total: number): string {
    const spread = 12; 
    const containerWidth = 80; 
    const cardWidth = 32; 
    const cardsWidth = spread * (total - 1) + cardWidth;
    const start = Math.max(0, (containerWidth - cardsWidth) / 2);
    return `${start + i * spread}px`;
  }

  getCardOffsetY(i: number): string {
    return `${i * 4}px`; 
  }
}
