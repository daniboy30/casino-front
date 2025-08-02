import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { RoomService } from '../../core/services/room.service';
import { WsService } from '../../core/services/ws.service';
import { RoomResponseDto } from '../../shared/models/room.model';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import {NgClass, NgForOf, NgIf} from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RoomCard } from '../../components/room-card/room-card';

@Component({
  selector: 'app-lobby',
  standalone: true,
  imports: [NgForOf, RoomCard, NgIf, ReactiveFormsModule, NgClass],
  templateUrl: './lobby.html'
})
export class Lobby implements OnInit, OnDestroy {
  rooms: RoomResponseDto[] = [];
  wsSubs: Subscription[] = [];
  loading = true;

  showDropdown = false;
  createRoomForm: FormGroup;
  loadingCreate = false;
  createRoomError = '';
  createRoomFieldErrors: Record<string, string> = {};
  alerts: { text: string; type: 'info' | 'success' | 'error' }[] = [];
  roomImages: Record<string, string> = {};

  constructor(
    private roomService: RoomService,
    private ws: WsService,
    private router: Router,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    this.createRoomForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(30)]],
    });
  }

  ngOnInit() {
    this.ws.joinChannel('lobby');
    this.fetchRooms();
    this.wsSubs = [
      this.ws.on('room:updated', () => this.fetchRooms())
    ];
  }

  fetchRooms() {
    this.loading = true;
    this.roomService.fetchAvailableRooms().subscribe({
      next: rooms => {
        this.rooms = Array.isArray(rooms) ? rooms : [];
        this.assignRoomImages();
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.rooms = [];
        this.loading = false;
      }
    });
  }

  assignRoomImages() {
    this.roomImages = {};
    for (const room of this.rooms) {
      const count = Math.max(0, Math.min(room.players.length, 7));
      const imgNum = Math.floor(Math.random() * 4) + 1;
      this.roomImages[room.id] = `/boards/${count}/${imgNum}.png`;
    }
  }

  joinRoom(room: RoomResponseDto) {
    this.roomService.joinRoom({ roomId: room.id }).subscribe({
      next: res => this.router.navigate(['/room', res.id]),
      error: err => {
        this.addAlert(err?.error?.message || 'No se pudo unir a la sala', 'error');
      }
    });
  }

  toggleDropdown() {
    this.createRoomError = '';
    this.createRoomFieldErrors = {};
    this.showDropdown = !this.showDropdown;
    if (!this.showDropdown) this.createRoomForm.reset();
  }

  submitCreateRoom() {
    if (this.createRoomForm.invalid) return;
    this.loadingCreate = true;
    this.createRoomError = '';
    this.createRoomFieldErrors = {};
    const { name } = this.createRoomForm.value;
    this.roomService.createRoom({ name }).subscribe({
      next: res => {
        this.loadingCreate = false;
        this.showDropdown = false;
        this.createRoomForm.reset();
        this.router.navigate(['/room', res.id]);
      },
      error: err => {
        this.loadingCreate = false;
        this.createRoomError = '';
        this.createRoomFieldErrors = {};
        const data = err.error?.data;
        if (data?.code === 'E_VALIDATION_ERROR' && Array.isArray(data.messages)) {
          for (const m of data.messages) {
            this.createRoomFieldErrors[m.field] = m.message;
          }
        } else {
          this.createRoomError = err?.error?.message || 'Error al crear sala';
        }
      }
    });
  }

  addAlert(text: string, type: 'info' | 'success' | 'error') {
    this.alerts.push({ text, type });
    setTimeout(() => this.alerts.shift(), 3000);
  }

  ngOnDestroy() {
    this.ws.leaveChannel('lobby');
    this.wsSubs.forEach(sub => sub.unsubscribe());
  }
}
