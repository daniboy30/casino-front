import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, BehaviorSubject } from 'rxjs';
import {GameResponseDto, RoundResponseDto} from '../../shared/models/game.model';
import {map, tap} from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  private _currentGame$ = new BehaviorSubject<GameResponseDto | null>(null);

  constructor(private http: HttpClient) {}

  get currentGame$(): Observable<GameResponseDto | null> {
    console.log("currentGame$ called");
    return this._currentGame$.asObservable();
  }

  fetchCurrentGame(gameId: string): Observable<GameResponseDto> {
    return this.http
      .get<{ data: RoundResponseDto; roomId?: string; hostId?: string }>(
        `${environment.apiBaseUrl}/games/current?gameId=${gameId}`
      )
      .pipe(
        map((res) => {
          const round = res.data;
          return {
            id: round.gameId,
            roomId: res.roomId ?? '',
            status: round.status as 'in_progress' | 'between_rounds' | 'ended',
            currentRound: round,
            hostId: res.hostId ?? '',
          } as GameResponseDto;
        })
      );
  }


  startGame(roomId: string): Observable<{ gameId: string }> {
    return this.http.post<{ gameId: string }>(
      `${environment.apiBaseUrl}/games/start`,
      { roomId }
    );
  }


  hit(gameId: string): Observable<void> {
    return this.http.post<void>(`${environment.apiBaseUrl}/games/hit`, { gameId });
  }

  stand(gameId: string): Observable<void> {
    return this.http.post<void>(`${environment.apiBaseUrl}/games/stand`, { gameId });
  }

  continueRound(gameId: string, decision: boolean): Observable<void> {
    return this.http.post<void>(`${environment.apiBaseUrl}/games/continue-round`, { gameId, decision });
  }

  cancelGame(gameId: string): Observable<void> {
    return this.http.post<void>(`${environment.apiBaseUrl}/games/cancel`, { gameId });
  }
}
