import { Component, Input } from '@angular/core';
import { NgStyle, NgIf } from '@angular/common';
import { PlayerHandComponent } from '../player-hand/player-hand.component';
import { ContinueRoundPromptComponent } from '../continue-round-prompt/continue-round-prompt.component';

@Component({
  selector: 'app-game-table',
  standalone: true,
  templateUrl: './game-table.component.html',
  imports: [NgStyle, NgIf, PlayerHandComponent, ContinueRoundPromptComponent],
  host: {
    'class': 'block w-full h-full',
  }
})
export class GameTableComponent {
  @Input() players: any[] = [];
  @Input() currentPlayerId: string = '';
  @Input() turnSeatIndex: number = 0;
  @Input() isHost: boolean = false;
  @Input() roundStatus: 'in_progress' | 'ended' = 'in_progress';

  get seatPositions() {
    const n = this.players.length;
    if (n === 1) return [{ left: '50%', top: '60%', transform: 'translate(-50%, -50%)' }];
    if (n === 2) return [
      { left: '65%', top: '65%', transform: 'translate(-50%, -50%)' },
      { left: '35%', top: '65%', transform: 'translate(-50%, -50%)' },
    ];
    if (n === 3) return [
      { left: '70%', top: '60%', transform: 'translate(-50%, -50%)' },
      { left: '50%', top: '75%', transform: 'translate(-50%, -50%)' },
      { left: '30%', top: '60%', transform: 'translate(-50%, -50%)' },
    ];
    if (n === 4) return [
      { left: '75%', top: '52%', transform: 'translate(-50%, -50%)' },
      { left: '60%', top: '72%', transform: 'translate(-50%, -50%)' },
      { left: '40%', top: '72%', transform: 'translate(-50%, -50%)' },
      { left: '25%', top: '52%', transform: 'translate(-50%, -50%)' },
    ];
    if (n === 5) return [
      { left: '78%', top: '44%', transform: 'translate(-50%, -50%)' },
      { left: '64%', top: '69%', transform: 'translate(-50%, -50%)' },
      { left: '50%', top: '79%', transform: 'translate(-50%, -50%)' },
      { left: '36%', top: '69%', transform: 'translate(-50%, -50%)' },
      { left: '22%', top: '44%', transform: 'translate(-50%, -50%)' },
    ];
    if (n === 6) return [
      { left: '88%', top: '37%', transform: 'translate(-50%, -50%)' },
      { left: '74%', top: '65%', transform: 'translate(-50%, -50%)' },
      { left: '60%', top: '80%', transform: 'translate(-50%, -50%)' },
      { left: '46%', top: '80%', transform: 'translate(-50%, -50%)' },
      { left: '32%', top: '65%', transform: 'translate(-50%, -50%)' },
      { left: '18%', top: '37%', transform: 'translate(-50%, -50%)' },
    ];
    return [
      { left: '95%', top: '30%', transform: 'translate(-50%, -50%)' },
      { left: '82%', top: '61%', transform: 'translate(-50%, -50%)' },
      { left: '68%', top: '79%', transform: 'translate(-50%, -50%)' },
      { left: '54%', top: '85%', transform: 'translate(-50%, -50%)' },
      { left: '40%', top: '79%', transform: 'translate(-50%, -50%)' },
      { left: '26%', top: '61%', transform: 'translate(-50%, -50%)' },
      { left: '13%', top: '30%', transform: 'translate(-50%, -50%)' },
    ];
  }

  /**
   * Devuelve los jugadores rotados, para que el de turno esté en seat 0.
   */
  get rotatedPlayers() {
    if (!this.players.length) return [];
    const idx = this.turnSeatIndex ?? 0;
    return [
      ...this.players.slice(idx),
      ...this.players.slice(0, idx)
    ];
  }

  get turnPlayer() {
    return this.players[this.turnSeatIndex];
  }

  get isCurrentPlayerTurn(): boolean {
    return (
      !!this.turnPlayer &&
      this.turnPlayer.userId === this.currentPlayerId &&
      this.turnPlayer.state === 'jugando' &&
      this.roundStatus === 'in_progress'
    );
  }

  plantarse() {
    // TODO: conecta a tu lógica
    console.log("Plantarse action triggered");
  }
  pedir() {
    // TODO: conecta a tu lógica
    console.log("Pedir action triggered");
  }
}
