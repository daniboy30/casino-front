import { Component, Input } from '@angular/core';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-player-state-icon',
  standalone: true,
  templateUrl: './player-state-icon.component.html',
  imports: [
    NgIf
  ]
})
export class PlayerStateIconComponent {
  @Input() state: 'jugando' | 'plantado' | 'bust' | 'bj' = 'jugando';
  @Input() isTurn: boolean = false;

  getIcon(): string {
    if (this.state === 'plantado') return '–';
    if (this.state === 'bust') return '💥';
    if (this.state === 'bj') return 'BJ';
    if (this.isTurn) return '+';
    return '';
  }
}
