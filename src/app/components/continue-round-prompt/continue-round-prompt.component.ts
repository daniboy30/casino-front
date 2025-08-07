import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-continue-round-prompt',
  standalone: true,
  templateUrl: './continue-round-prompt.component.html',
  imports: [CommonModule]
})
export class ContinueRoundPromptComponent {
  @Input() player: any;
  @Output() stand = new EventEmitter<void>();
  @Output() hit = new EventEmitter<void>();

  get isBust(): boolean {
    return this.player?.puntos > 21;
  }

  get promptTitle(): string {
    return this.isBust ? '¡Te pasaste!' : 'Tu Turno';
  }

  get promptMessage(): string {
    if (this.isBust) {
      return `Tienes ${this.player?.puntos} puntos. Solo puedes plantarte.`;
    }
    return 'Elige sabiamente - ¡La suerte está en tus cartas!';
  }

  pedir() { 
    if (!this.isBust) {
      this.hit.emit(); 
    }
  }
  
  plantarse() { 
    this.stand.emit(); 
  }
}
