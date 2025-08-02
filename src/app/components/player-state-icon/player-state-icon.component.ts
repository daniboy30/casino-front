import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-player-state-icon',
  standalone: true,
  templateUrl: './player-state-icon.component.html',
  imports: [CommonModule]
})
export class PlayerStateIconComponent {
  @Input() state: string = '';

  getStateIcon(): string {
    switch(this.state) {
      case 'jugando': return '+';
      case 'plantado': return '–';
      case 'bust': return '💥';
      case 'bj': return 'BJ';
      default: return '';
    }
  }
}
