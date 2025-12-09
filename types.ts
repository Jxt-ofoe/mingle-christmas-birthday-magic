export enum MusicState {
  CHRISTMAS = 'CHRISTMAS',
  BIRTHDAY = 'BIRTHDAY',
  MUTED = 'MUTED',
}

export type ViewState = 'LOGIN' | 'WELCOME' | 'MAIN';

export interface Song {
  id: string;
  title: string;
  artist: string;
  url: string;
  note: string;
}

export interface Photo {
  id: string;
  url: string;
  caption: string;
  theme: 'christmas' | 'birthday';
}