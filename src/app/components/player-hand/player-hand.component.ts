import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardsStackComponent } from '../cards-stack/cards-stack.component';
import { PlayerStateIconComponent } from '../player-state-icon/player-state-icon.component';
import { Card, RoundPlayerResponseDto } from '../../shared/models/game.model';

@Component({
  selector: 'app-player-hand',
  standalone: true,
  templateUrl: './player-hand.component.html',
  imports: [
    CommonModule,
    CardsStackComponent,
    PlayerStateIconComponent
  ]
})
export class PlayerHandComponent {
  @Input() player!: RoundPlayerResponseDto;
  @Input() currentPlayerId!: string;
  @Input() turnSeatIndex!: number;
  @Input() isHost!: boolean;
  @Input() roundStatus!: 'in_progress' | 'ended';

  getCardVisibility(): "front" | "back" {
    return this.isHost || this.roundStatus === 'ended' || this.player.userId === this.currentPlayerId
      ? 'front'
      : 'back';
  }

}
