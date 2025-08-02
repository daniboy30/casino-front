export interface CreateRoomDto {
  name: string;
}
export interface JoinRoomDto {
  roomId: string;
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

export interface StartGameResponse {
  success: boolean;
  message: string;
  data: { gameId: string };
}
