export interface Card {
  valor: string;
  valorNumerico: number;
  palo: string;
}

export interface RoundPlayerResponseDto {
  userId: string;
  cartas: Card[];
  state: 'jugando' | 'plantado' | 'bust' | 'bj';
  puntos: number;
  ganador: boolean;
  nombre: string;
}

export interface RoundResponseDto {
  id: string;
  gameId: string;
  status: 'in_progress' | 'ended';
  deckCount: number;
  turnSeatIndex: number;
  players: RoundPlayerResponseDto[];
  gameStatus: 'in_progress' | 'between_rounds' | 'ended';
  decisions?: { [userId: string]: boolean }; // <-- Nuevo campo opcional
}

export interface GameResponseDto {
  id: string;
  roomId: string;
  status: 'in_progress' | 'between_rounds' | 'ended';
  currentRound: RoundResponseDto | null;
  hostId: string;
}

export interface RoomPlayerDto {
  id: string;
  name: string;
  seatIndex: number;
}

export type RoomStatus =
  | 'waiting_players'
  | 'waiting_start'
  | 'full'
  | 'in_game'
  | 'between_rounds'
  | 'ended';

export interface RoomResponseDto {
  id: string;
  name: string;
  hostId: string;
  status: RoomStatus;
  players: RoomPlayerDto[];
  backgroundIndex: number;
}
