import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import {
  CreateRoomDto,
  JoinRoomDto,
  RoomResponseDto, StartGameResponse
} from '../../shared/models/room.model';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap, map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class RoomService {
  #http = inject(HttpClient);

  private _rooms$ = new BehaviorSubject<RoomResponseDto[]>([]);
  public rooms$ = this._rooms$.asObservable();

  private _currentRoom$ = new BehaviorSubject<RoomResponseDto | null>(null);
  public currentRoom$ = this._currentRoom$.asObservable();

  fetchAvailableRooms(): Observable<RoomResponseDto[]> {
    return this.#http
      .get<{ data: RoomResponseDto[] }>(`${environment.apiBaseUrl}/rooms/available`)
      .pipe(
        map(res => res.data),
        tap(rooms => this._rooms$.next(rooms))
      );
  }

  createRoom(data: CreateRoomDto): Observable<RoomResponseDto> {
    return this.#http
      .post<{ data: RoomResponseDto }>(`${environment.apiBaseUrl}/rooms/create`, data)
      .pipe(
        map(res => res.data),
        tap(room => this._currentRoom$.next(room))
      );
  }

  joinRoom(data: JoinRoomDto): Observable<RoomResponseDto> {
    return this.#http
      .post<{ data: RoomResponseDto }>(`${environment.apiBaseUrl}/rooms/join`, data)
      .pipe(
        map(res => res.data),
        tap(room => this._currentRoom$.next(room))
      );
  }

  fetchCurrentRoom(roomId: string): Observable<RoomResponseDto> {
    return this.#http
      .get<{ data: RoomResponseDto }>(`${environment.apiBaseUrl}/rooms/current?roomId=${roomId}`)
      .pipe(
        map(res => res.data),
        tap(room => this._currentRoom$.next(room))
      );
  }

  startGame(roomId: string): Observable<StartGameResponse> {
    return this.#http.post<StartGameResponse>(
      `${environment.apiBaseUrl}/rooms/start`,
      { roomId }
    );
  }


  leaveRoom(data: { roomId: string }): Observable<any> {
    return this.#http
      .post<{ success: boolean; message: string }>(`${environment.apiBaseUrl}/rooms/leave`, data);
  }

  deleteRoom(data: { roomId: string }): Observable<any> {
    return this.#http
      .post<{ success: boolean; message: string }>(`${environment.apiBaseUrl}/rooms/delete`, data);
  }

  get roomsSnapshot(): RoomResponseDto[] {
    return this._rooms$.value;
  }
  get currentRoomSnapshot(): RoomResponseDto | null {
    return this._currentRoom$.value;
  }

  clearRooms() { this._rooms$.next([]); }
  clearCurrentRoom() { this._currentRoom$.next(null); }
}
