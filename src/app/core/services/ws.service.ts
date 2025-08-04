import { Injectable, NgZone } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Subject, Subscription } from 'rxjs';
import { environment } from '../../environments/environment';

// Puedes agregar aquí todos los eventos personalizados que uses
const SOCKET_EVENTS = [
  'room:updated',
  'room:joined',
  'room:leave',
  'room:started',
  'room:deleted',
  'turn:next',
  'round:ended',
  'round:started',
  'continue:waiting',
  'game:ended',
];

@Injectable({ providedIn: 'root' })
export class WsService {
  private socket: Socket;
  // Mapa de Subject por cada evento
  events: Record<string, Subject<any>> = {};

  constructor(private zone: NgZone) {
    this.socket = io(environment.apiBaseUrl, {
      transports: ['websocket'],
      autoConnect: true,
    });

    // Inicializa cada evento como Subject
    for (const event of SOCKET_EVENTS) {
      this.events[event] = new Subject<any>();
    }

    // Escucha todos los eventos que llegan del servidor
    this.socket.onAny((event: string, ...args: any[]) => {
      console.log('[SOCKET][CLIENT][onAny] Recibido:', event, ...args);
      this.zone.run(() => {
        if (this.events[event]) {
          this.events[event].next(args[0]);
        }
      });
    });
  }

  on(event: string, callback: (payload: any) => void): Subscription {
    if (!this.events[event]) {
      // Si intentas suscribir un evento que no existe, lo crea
      this.events[event] = new Subject<any>();
    }
    return this.events[event].subscribe(callback);
  }

  /** Unirse a un canal (por ejemplo el gameId de la partida) */
  joinChannel(channelName: string) {
    console.log('[SOCKET][CLIENT] Emitiendo joinChannel:', channelName);
    this.socket.emit('joinChannel', channelName);
  }

  /** Salir de un canal (ej: al salir del gameId de la partida) */
  leaveChannel(channelName: string) {
    console.log('[SOCKET][CLIENT] Emitiendo leaveChannel:', channelName);
    this.socket.emit('leaveChannel', channelName);
  }
}
