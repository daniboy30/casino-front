import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerHandComponent } from '../player-hand/player-hand.component';
import { TimerComponent } from '../timer/timer.component';
import { RoundPlayerResponseDto } from '../../shared/models/game.model';

@Component({
  selector: 'app-game-table',
  standalone: true,
  templateUrl: './game-table.component.html',
  imports: [
    CommonModule,
    PlayerHandComponent,
    TimerComponent
  ]
})
export class GameTableComponent {
  @Input() players: RoundPlayerResponseDto[] = [];
  @Input() currentPlayerId: string = '';
  @Input() turnSeatIndex: number = 0;
  @Input() isHost: boolean = false;
  @Input() roundStatus: 'in_progress' | 'ended' = 'in_progress';

  getPlayerState(state: string): string {
    switch(state) {
      case 'jugando': return 'playing';
      case 'plantado': return 'stand';
      case 'bust': return 'bust';
      case 'bj': return 'blackjack';
      default: return '';
    }
  }
}
