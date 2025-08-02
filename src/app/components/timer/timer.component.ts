import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-timer',
  standalone: true,
  templateUrl: './timer.component.html',
  imports: [CommonModule]
})
export class TimerComponent {
  @Input() currentPlayerId!: string;
  @Input() turnSeatIndex!: number;
  @Output() onFinish = new EventEmitter<void>();

  timer: number = 30;

  ngOnInit() {
    this.startTimer();
  }

  startTimer() {
    const interval = setInterval(() => {
      if (this.timer > 0) {
        this.timer--;
      } else {
        clearInterval(interval);
        this.onFinish.emit();
      }
    }, 1000);
  }
}
