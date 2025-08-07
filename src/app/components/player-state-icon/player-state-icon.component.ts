import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-player-state-icon',
  standalone: true,
  templateUrl: './player-state-icon.component.html',
  imports: [NgIf]
})
export class PlayerStateIconComponent {
  @Input() state: 'jugando' | 'plantado' | 'bust' | 'bj' = 'jugando';
  @Input() isTurn: boolean = false;
  @Input() showFinal?: boolean = false; 

  getIcon(): string {
    if (this.showFinal) {
      if (this.state === 'plantado') return '–';
      if (this.state === 'bust') return '';
      if (this.state === 'bj') return '';
      return '';
    }
    if (this.state === 'plantado') return '–';
    return '';
  }
}
