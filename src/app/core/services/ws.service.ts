import { Injectable, NgZone } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Subject, Subscription } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class WsService {
  private socket: Socket;

  events: Record<string, Subject<any>> = {
    'room:updated': new Subject<void>(),
    'room:joined': new Subject<{ userName: string }>(),
    'room:leave': new Subject<{ userName: string }>(),        // Agregado
    'room:started': new Subject<void>(),
    'room:deleted': new Subject<{ message?: string }>(),       // Agregado
  };

  constructor(private zone: NgZone) {
    this.socket = io(environment.apiBaseUrl, {
      transports: ['websocket'],
      autoConnect: true,
    });

    this.socket.onAny((event: string, ...args: any[]) => {
      console.log('[SOCKET][CLIENT][onAny] Recibido:', event, ...args);

      this.zone.run(() => {
        if (event in this.events) {
          this.events[event].next(args[0]);
        }
      });
    });
  }

  on(event: string, callback: (payload: any) => void): Subscription {
    console.log('[SOCKET][CLIENT] Subscrito a:', event);
    return this.events[event].subscribe(callback);
  }

  joinChannel(channelName: string) {
    console.log('[SOCKET][CLIENT] Emitiendo joinChannel:', channelName);
    this.socket.emit('joinChannel', channelName);
  }

  leaveChannel(channelName: string) {
    this.socket.emit('leaveChannel', channelName);
  }
}
