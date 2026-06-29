'use client';
// en un futuro agregar un marco con estilos y temas
import { useState, useEffect } from 'react';
import { useTheme } from '@/lib/hooks/use-theme';
import { useSpotifyPlayer } from '@/lib/hooks/use-spotify-player';
import styles from './spotify-player.module.css';

export function SpotifyPlayer({ playlistUri }: { playlistUri: string }) {

  const { isLoading, containerRef } = useSpotifyPlayer({
    playlistUri,
  });

  return (
<iframe
  title="Spotify Embed: Recommendation Playlist "
  src={`${playlistUri}?utm_source=generator&theme=0`}
  style={{ minHeight: '360px' }}
  frameBorder="0"
  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
  loading="lazy"
/>
  );
}