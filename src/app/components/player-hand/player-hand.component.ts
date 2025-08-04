import { Component, Input } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';
import { CardComponent } from '../card/card.component';

@Component({
  selector: 'app-player-hand',
  standalone: true,
  templateUrl: './player-hand.component.html',
  imports: [NgForOf, CardComponent],
})
export class PlayerHandComponent {
  @Input() player: any;
  @Input() isHost: boolean = false;
  @Input() isCurrentPlayer: boolean = false;
  @Input() roundStatus: 'in_progress' | 'ended' = 'in_progress';

  showFront(card: any): boolean {
    // El host siempre ve todo, el propio jugador ve sus cartas, los demás no
    if (this.isHost) return true;
    if (this.isCurrentPlayer) return true;
    return false;
  }
}
