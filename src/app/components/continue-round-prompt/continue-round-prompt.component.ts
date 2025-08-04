import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-continue-round-prompt',
  standalone: true,
  templateUrl: './continue-round-prompt.component.html'
})
export class ContinueRoundPromptComponent {
  @Input() player: any;
  @Output() stand = new EventEmitter<void>();
  @Output() hit = new EventEmitter<void>();

  pedir() { this.hit.emit(); }
  plantarse() { this.stand.emit(); }
}
