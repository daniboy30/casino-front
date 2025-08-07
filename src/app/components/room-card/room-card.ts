import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RoomResponseDto } from '../../shared/models/room.model';
import { NgClass, NgIf } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-room-card',
  standalone: true,
  imports: [NgClass, NgIf],
  templateUrl: './room-card.html'
})
export class RoomCard {
  @Input() room!: RoomResponseDto;
  @Output() join = new EventEmitter<void>();

  constructor(private auth: AuthService) {}

  onJoin() {
    this.join.emit();
  }

  getStatusText(status: string): string {
    const statusMap: Record<string, string> = {
      'waiting_players': 'ESPERANDO',
      'waiting_start': 'LISTO',
      'full': 'LLENO',
      'in_game': 'EN JUEGO',
      'between_rounds': 'PAUSA',
      'ended': 'TERMINADO'
    };
    return statusMap[status] || status.toUpperCase();
  }

  getHostName(): string {
    const currentUser = this.auth.user;
    if (currentUser && currentUser.id === this.room.hostId) {
      console.log('Current user is host:', currentUser.name);
      return currentUser.name;
    }
    
    const host = this.room.players.find(p => p.id === this.room.hostId);
    if (host) {
      console.log('Host found in players:', host);
      return host.name;
    }
    
    if (this.room.players.length > 0) {
      console.log('Using first player:', this.room.players[0]);
      return this.room.players[0].name;
    }
    
    if (currentUser) {
      console.log('Using current user as fallback:', currentUser.name);
      return currentUser.name;
    }
    
    return 'Usuario';
  }

  isCurrentUserHost(): boolean {
    const currentUser = this.auth.user;
    return !!(currentUser && currentUser.id === this.room.hostId);
  }
}
