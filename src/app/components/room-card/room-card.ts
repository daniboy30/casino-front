import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RoomResponseDto } from '../../shared/models/room.model';
import {NgClass, NgIf, UpperCasePipe} from '@angular/common';

@Component({
  selector: 'app-room-card',
  standalone: true,
  imports: [NgClass, UpperCasePipe, NgIf],
  templateUrl: './room-card.html'
})
export class RoomCard {
  @Input() room!: RoomResponseDto;
  @Input() imgUrl: string = '';
  @Output() join = new EventEmitter<void>();
}
