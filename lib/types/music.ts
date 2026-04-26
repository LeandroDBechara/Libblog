// LibBlog - Tipos para componentes de música (Spotify)
import { ThemeName } from './index';

/** Props para el componente SpotifyPlayer */
export interface SpotifyPlayerProps {
  theme: ThemeName;
  playlistUri: string;
}

/** Mapping de tema del blog → parámetros de Spotify */
export interface ThemeMapping {
  spotifyTheme: '0' | 'dark';
  borderVar: string;
}
