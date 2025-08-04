import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../../core/services/game.service';
import { WsService } from '../../core/services/ws.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { GameResponseDto } from '../../shared/models/game.model';
import { GameTableComponent } from '../../components/game-table/game-table.component';

@Component({
  selector: 'app-game',
  standalone: true,
  templateUrl: './game.html',
  imports: [CommonModule, GameTableComponent],
})
export class GameComponent implements OnInit, OnDestroy {
  game: GameResponseDto | null = null;
  currentPlayerId: string = '';
  isHost = false;
  loading = true;
  error = '';
  wsSubs: Subscription[] = [];
  gameId: string = '';

  constructor(
    private gameService: GameService,
    private ws: WsService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Obtener el userId de localStorage plano o como objeto
    const userIdPlain = localStorage.getItem('userId');
    if (userIdPlain) {
      this.currentPlayerId = userIdPlain;
    } else {
      const userObjStr = localStorage.getItem('user');
      if (userObjStr) {
        try {
          this.currentPlayerId = JSON.parse(userObjStr).id || '';
        } catch {
          this.currentPlayerId = '';
        }
      }
    }
    this.gameId = this.route.snapshot.paramMap.get('id') || '';
    if (this.gameId) {
      this.joinGameChannel();
      this.loadGame();
      this.subscribeWsEvents();
    }
  }

  loadGame() {
    this.loading = true;
    this.gameService.fetchCurrentGame(this.gameId).subscribe({
      next: (game) => {
        this.game = game;
        this.isHost = this.game.hostId === this.currentPlayerId;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.error = 'No se pudo cargar el juego.';
      },
    });
  }

  subscribeWsEvents() {
    // Almacena todas las subs para poder limpiarlas en ngOnDestroy
    this.wsSubs.push(
      this.ws.on('turn:next', () => this.loadGame()),
      this.ws.on('round:ended', () => this.loadGame()),
      this.ws.on('round:started', () => this.loadGame()),
      this.ws.on('continue:waiting', () => this.loadGame()),
      this.ws.on('game:ended', () => {
        this.loadGame();
        // Puedes redirigir a lobby o mostrar modal, etc.
      })
    );
  }

  joinGameChannel() {
    this.ws.joinChannel(this.gameId);
  }

  ngOnDestroy() {
    this.ws.leaveChannel(this.gameId);
    this.wsSubs.forEach((sub) => sub.unsubscribe());
  }
}
