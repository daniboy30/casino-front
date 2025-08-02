import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameService } from '../../core/services/game.service';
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

  constructor(
    private gameService: GameService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.currentPlayerId = localStorage.getItem('userId') || '';
    const gameId = this.route.snapshot.paramMap.get('id');
    if (gameId) {
      this.loading = true;
      this.gameService.fetchCurrentGame(gameId).subscribe({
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
  }

  ngOnDestroy() {
    this.wsSubs.forEach((sub) => sub.unsubscribe());
  }
}
