'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { IFrameAPI, EmbedController } from '@/lib/types/music';

interface UseSpotifyPlayerOptions {
  playlistUri: string;
  onTrackChange?: (uri: string) => void;
}

interface UseSpotifyPlayerReturn {
  isLoading: boolean;
  currentTrack: string | null;
  controller: EmbedController | null;
  containerRef: React.RefObject<HTMLDivElement>;
  loadTrack: (uri: string) => void;
}

/** Scripts de Spotify */
const SPOTIFY_SCRIPT_ID = 'spotify-iframe-api';
const SPOTIFY_SCRIPT_URL = 'https://open.spotify.com/embed/iframe-api';

export function useSpotifyPlayer({
  playlistUri,
  onTrackChange,
}: UseSpotifyPlayerOptions): UseSpotifyPlayerReturn {
  const [isLoading, setIsLoading] = useState(true);
  const [currentTrack, setCurrentTrack] = useState<string | null>(null);
  const [controller, setController] = useState<EmbedController | null>(null);
  const containerRef = useRef<HTMLDivElement>(null!);
  const scriptLoadedRef = useRef(false);

  /** Cargar script de Spotify dinámicamente */
  const loadScript = useCallback((): Promise<IFrameAPI> => {
    return new Promise((resolve, reject) => {
      // Si ya está cargado, usar la API directamente
      if (scriptLoadedRef.current && typeof window.onSpotifyIframeApiReady === 'function') {
        const api = (window as unknown as { onSpotifyIframeApiReady: (api: IFrameAPI) => void }).onSpotifyIframeApiReady;
        resolve(api as unknown as IFrameAPI);
        return;
      }

      // Verificar si el script ya existe
      const existingScript = document.getElementById(SPOTIFY_SCRIPT_ID);
      if (existingScript) {
        const checkReady = setInterval(() => {
          if (scriptLoadedRef.current && typeof window.onSpotifyIframeApiReady === 'function') {
            clearInterval(checkReady);
            resolve((window as unknown as { onSpotifyIframeApiReady: (api: IFrameAPI) => void }).onSpotifyIframeApiReady as unknown as IFrameAPI);
          }
        }, 100);
        return;
      }

      // Crear el script
      const script = document.createElement('script');
      script.id = SPOTIFY_SCRIPT_ID;
      script.src = SPOTIFY_SCRIPT_URL;
      script.async = true;

      window.onSpotifyIframeApiReady = (IFrameAPI: IFrameAPI) => {
        scriptLoadedRef.current = true;
        resolve(IFrameAPI);
      };

      script.onerror = () => {
        reject(new Error('Failed to load Spotify iframe API'));
      };

      document.body.appendChild(script);
    });
  }, []);

  /** Crear el controller de Spotify */
  const createController = useCallback(
    async (container: HTMLDivElement, uri: string) => {
      try {
        setIsLoading(true);
        const IFrameAPI = await loadScript();

        IFrameAPI.createController(
          container,
          {
            uri: uri,
            width: '100%',
            height: '152',
            theme: '0',
          },
          (newController: EmbedController) => {
            setController(newController);
            setIsLoading(false);

            // Escuchar cambios de track
            newController.addListener('spotify_audio_state_changed', (state) => {
              // Spotify no expone el URI directamente, así que monitoreamos el estado
            });
          }
        );
      } catch (error) {
        console.error('Error creating Spotify controller:', error);
        setIsLoading(false);
      }
    },
    [loadScript]
  );

  /** Cargar un track específico */
  const loadTrack = useCallback(
    (uri: string) => {
      setCurrentTrack(uri);
      if (controller) {
        controller.loadUri(uri);
      }
      onTrackChange?.(uri);
    },
    [controller, onTrackChange]
  );

  /** Efecto principal para inicializar el player */
  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    // Limpiar cualquier controller previo
    if (controller) {
      // El controller de Spotify no tiene método destroy, 
      // pero podemos remover el contenido del contenedor
      container.innerHTML = '';
    }

    createController(container, playlistUri);

    return () => {
      // Cleanup: destruir controller
      if (controller) {
        try {
          container.innerHTML = '';
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, [playlistUri, createController, controller]);

  return {
    isLoading,
    currentTrack,
    controller,
    containerRef: containerRef as React.RefObject<HTMLDivElement>,
    loadTrack,
  };
}