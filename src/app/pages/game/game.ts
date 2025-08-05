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
  showWinner = false;
  winners: string[] = [];
  continueLoading = false;
  decisionSent = false;
  hasVoted = false;

  constructor(
    private gameService: GameService,
    private ws: WsService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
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
      next: (game: any) => {
        this.game = game;
        this.isHost = this.game?.hostId === this.currentPlayerId;
        this.hasVoted =
          !!(game.currentRound?.decisions && game.currentRound.decisions[this.currentPlayerId] !== undefined);
        this.checkWinners();
        this.loading = false;

        // SOLO SI el estado del juego es ended, redirige a lobby
        if (this.game?.currentRound?.gameStatus === 'ended') {
          this.router.navigate(['/lobby']);
        }
      },
      error: () => {
        this.loading = false;
        this.error = 'No se pudo cargar el juego.';
      },
    });
  }



  checkWinners() {
    this.showWinner = false;
    this.winners = [];
    if (!this.game?.currentRound) return;
    if (this.game.currentRound.status === 'ended') {
      const winners = this.game.currentRound.players.filter((p: any) => p.ganador);
      this.winners = winners.map((w: any) => w.nombre?.toUpperCase());
      this.showWinner = this.winners.length > 0;
    }
    this.decisionSent = false;
  }

  subscribeWsEvents() {
    this.wsSubs.push(
      this.ws.on('turn:next', () => this.loadGame()),
      this.ws.on('round:ended', () => this.loadGame()),
      this.ws.on('round:started', () => {
        this.decisionSent = false;
        this.showWinner = false;
        this.loadGame();
      }),
      this.ws.on('continue:waiting', () => this.loadGame()),
      this.ws.on('game:ended', () => {
        // Redirigir al lobby cuando el juego termina
        this.router.navigate(['/lobby']);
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

  onHit() {
    if (!this.gameId) return;
    this.gameService.hit(this.gameId).subscribe();
  }
  onStand() {
    if (!this.gameId) return;
    this.gameService.stand(this.gameId).subscribe();
  }

  toLobby() {
    this.router.navigate(['/lobby']);
  }

  onContinueDecision(decision: boolean) {
    this.continueLoading = true;
    this.gameService.continueRound(this.gameId, decision).subscribe({
      next: () => {
        this.continueLoading = false;
        this.decisionSent = true;
        this.hasVoted = true;
      },
      error: () => {
        this.continueLoading = false;
      },
    });
  }

  // --- Helpers para HTML estrictamente tipado ---

  get playerList() {
    return this.game?.currentRound?.players ?? [];
  }

  playerReady(playerId: string): boolean {
    const round = this.game?.currentRound;
    if (!round || !round.decisions) return false;
    return round.decisions[playerId] !== undefined;
  }
}
