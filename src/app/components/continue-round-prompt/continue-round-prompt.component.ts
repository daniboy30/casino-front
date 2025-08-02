import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-continue-round-prompt',
  standalone: true,
  templateUrl: './continue-round-prompt.component.html',
  imports: [CommonModule]
})
export class ContinueRoundPromptComponent {
  @Output() continueRound = new EventEmitter<boolean>();

  onContinue(answer: boolean) {
    this.continueRound.emit(answer);
  }
}
