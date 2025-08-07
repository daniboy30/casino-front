import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RoomService } from '../../core/services/room.service';
import { WsService } from '../../core/services/ws.service';
import { AuthService } from '../../core/services/auth.service';
import { RoomResponseDto } from '../../shared/models/room.model';
import { Subscription } from 'rxjs';
import { NgIf, NgForOf, NgClass } from '@angular/common';
import {GameService} from '../../core/services/game.service';

@Component({
  selector: 'app-room',
  standalone: true,
  templateUrl: './room.html',
  imports: [NgIf, NgForOf, NgClass],
})
export class Room implements OnInit, OnDestroy {
  room: RoomResponseDto | null = null;
  loading = true;
  error = '';
  wsSubs: Subscription[] = [];
  userId: string | null = null;
  isHost = false;
  alerts: { text: string; type: 'info' | 'success' | 'error' }[] = [];
  private roomId: string = '';

  seatPositions = [
    { left: '80.7%', top: '45.5%' },  
    { left: '70.5%', top: '55.7%' },   
    { left: '58.5%', top: '60%' },     
    { left: '44.5%', top: '62%' },    
    { left: '31.6%', top: '60.2%' },   
    { left: '20.8%', top: '54%' },     
    { left: '12.5%', top: '43.5%' },   
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private roomService: RoomService,
    private ws: WsService,
    private auth: AuthService,
    private gameService: GameService
  ) {}

  ngOnInit() {
    this.userId = this.auth.user?.id ?? null;
    this.roomId = this.route.snapshot.paramMap.get('id') ?? '';
    this.fetchRoom(this.roomId);

    this.ws.joinChannel('lobby');
    this.ws.joinChannel(this.roomId);

    this.wsSubs = [
      this.ws.on('room:updated', () => this.fetchRoom(this.roomId)),
      this.ws.on('room:joined', (payload) => this.addAlert(`${payload.userName} se ha unido a la sala`, 'info')),
      this.ws.on('room:leave', (payload) => this.addAlert(`${payload.userName} salió de la sala`, 'info')),
      this.ws.on('room:started', (payload) => {
        console.log("ha iniciado")
        this.addAlert('La partida ha comenzado. Redirigiendo...', 'success');
        setTimeout(() => this.router.navigate(['/game', payload.gameId]), 900);
      }),
      this.ws.on('room:deleted', (payload) => {
        this.addAlert(payload.message || 'El anfitrión eliminó la sala.', 'error');
        setTimeout(() => this.router.navigate(['/lobby']), 1100);
      }),
    ];
  }

  fetchRoom(roomId: string) {
    this.loading = true;
    this.error = '';
    this.roomService.fetchCurrentRoom(roomId).subscribe({
      next: (room) => {
        this.room = room;
        this.isHost = (this.userId !== null && room.hostId === this.userId);
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.error = 'No se pudo cargar la sala';
        setTimeout(() => this.router.navigate(['/lobby']), 1600);
      }
    });
  }

  getSeatPosition(seatIndex: number) {
    return this.seatPositions[seatIndex];
  }

  getPlayerPosition(index: number) {
    const totalPlayers = this.room?.players?.length || 1;
    const angle = (index * 360) / totalPlayers;
    const radius = 35; 
    
    const radian = (angle - 90) * (Math.PI / 180); // -90 para empezar arriba
    const x = 50 + Math.cos(radian) * radius; // Centro + desplazamiento
    const y = 50 + Math.sin(radian) * radius;
    
    return {
      left: `${x}%`,
      top: `${y}%`
    };
  }

  startGame() {
    if (!this.room) return;
    if ((this.room.players?.length ?? 0) < 4 || this.room.status === 'in_game') {
      this.addAlert('Se requieren al menos 4 jugadores para iniciar la partida.', 'error');
      return;
    }
    this.loading = true;
    this.gameService.startGame(this.room.id).subscribe({
      next: (res: any) => {
        this.loading = false;
        // Tu endpoint regresa { success, message, data: { gameId } }
        const gameId = res?.data?.gameId;
        if (gameId) {
          this.router.navigate(['/game', gameId]);
        } else {
          this.addAlert('No se pudo obtener el ID de la partida.', 'error');
        }
      },
      error: () => {
        this.loading = false;
        this.addAlert('No se pudo iniciar la partida.', 'error');
      }
    });
  }


  leaveRoom() {
    if (!this.room || !this.userId) return;
    this.loading = true;
    this.roomService.leaveRoom({ roomId: this.room.id }).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/lobby']);
      },
      error: () => { this.loading = false; }
    });
  }

  deleteRoom() {
    if (!this.room) return;
    this.loading = true;
    this.roomService.deleteRoom({ roomId: this.room.id }).subscribe({
      next: () => { this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  addAlert(text: string, type: 'info' | 'success' | 'error') {
    this.alerts.push({ text, type });
    setTimeout(() => this.alerts.shift(), 2600);
  }

  ngOnDestroy() {
    this.ws.leaveChannel(this.roomId);
    this.ws.leaveChannel('lobby');
    this.wsSubs.forEach(sub => sub.unsubscribe());
  }
}
