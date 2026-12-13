import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { TRACKS } from '../data/tracks';

const PlayerContext = createContext(null);

let ytApiPromise = null;
function loadYouTubeAPI() {
  if (typeof window === 'undefined') return Promise.reject();
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prev) prev();
      resolve(window.YT);
    };
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    document.head.appendChild(tag);
  });
  return ytApiPromise;
}

export function PlayerProvider({ children }) {
  const [currentIndex, setCurrentIndex] = useState(11); // BTS - Dynamite default preview metadata (not auto-played)
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [playerError, setPlayerError] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(75);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [isLikelyAd, setIsLikelyAd] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const playerRef = useRef(null);
  const hostIdRef = useRef('yt-exhibition-player-host');
  const pendingTrackRef = useRef(null);
  const isReadyRef = useRef(false);
  const autoOpenedForAdRef = useRef(false);
  const showVideoRef = useRef(false);

  useEffect(() => {
    showVideoRef.current = showVideo;
  }, [showVideo]);

  const currentTrack = TRACKS[currentIndex];

  // Update dynamic CSS aura color when active track changes
  useEffect(() => {
    if (currentTrack?.accentColor) {
      document.documentElement.style.setProperty('--player-aura', currentTrack.accentColor);
    }
  }, [currentTrack]);

  // Poll real playback time & detect YouTube pre-roll/mid-roll ads while playing
  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      const p = playerRef.current;
      if (p && typeof p.getCurrentTime === 'function') {
        const ct = p.getCurrentTime() || 0;
        const dur = p.getDuration() || 0;
        setCurrentTime(ct);
        if (dur > 0) setDuration(dur);

        const vId = typeof p.getVideoData === 'function' ? p.getVideoData()?.video_id : null;
        const adDetected = Boolean(
          (vId && currentTrack?.youtubeId && vId !== currentTrack.youtubeId) ||
            (dur > 0 && dur <= 65)
        );
        setIsLikelyAd(adDetected);

        if (adDetected && !showVideoRef.current) {
          autoOpenedForAdRef.current = true;
          setShowVideo(true);
        } else if (!adDetected && autoOpenedForAdRef.current) {
          autoOpenedForAdRef.current = false;
          setShowVideo(false);
        }
      }
    }, 250);
    return () => clearInterval(timer);
  }, [isPlaying, currentTrack]);

  const initOrLoad = useCallback(
    async (track, autoplay = true) => {
      setHasInteracted(true);
      setPlayerError(null);
      setIsLikelyAd(false);
      setIsBuffering(autoplay);

      if (playerRef.current && isReadyRef.current) {
        try {
          if (autoplay) {
            playerRef.current.loadVideoById(track.youtubeId);
          } else {
            playerRef.current.cueVideoById(track.youtubeId);
          }
          playerRef.current.setVolume(volume);
        } catch {
          setPlayerError('Unable to load video in embedded player.');
          setIsBuffering(false);
        }
        return;
      }

      pendingTrackRef.current = { track, autoplay };
      try {
        const YT = await loadYouTubeAPI();
        if (playerRef.current) return;
        playerRef.current = new YT.Player(hostIdRef.current, {
          height: '200',
          width: '320',
          videoId: track.youtubeId,
          playerVars: {
            autoplay: autoplay ? 1 : 0,
            controls: 1,
            modestbranding: 1,
            rel: 0,
            playsinline: 1,
          },
          events: {
            onReady: (e) => {
              isReadyRef.current = true;
              e.target.setVolume(volume);
              const pending = pendingTrackRef.current;
              if (pending && pending.track.youtubeId !== track.youtubeId) {
                e.target.loadVideoById(pending.track.youtubeId);
              } else if (autoplay) {
                e.target.playVideo();
              }
            },
            onStateChange: (e) => {
              // YT.PlayerState: -1 unstarted, 0 ended, 1 playing, 2 paused, 3 buffering, 5 cued
              if (e.data === 1) {
                setIsPlaying(true);
                setIsBuffering(false);
                setPlayerError(null);
                const d = e.target.getDuration?.() || 0;
                if (d > 0) setDuration(d);
              } else if (e.data === 2 || e.data === 5 || e.data === -1) {
                setIsPlaying(false);
                setIsBuffering(false);
              } else if (e.data === 3) {
                setIsBuffering(true);
              } else if (e.data === 0) {
                setIsPlaying(false);
                setIsBuffering(false);
                setIsLikelyAd(false);
                setCurrentIndex((prev) => {
                  const next = (prev + 1) % TRACKS.length;
                  setTimeout(() => {
                    playerRef.current?.loadVideoById(TRACKS[next].youtubeId);
                  }, 50);
                  return next;
                });
              }
            },
            onError: (e) => {
              setIsPlaying(false);
              setIsBuffering(false);
              const code = e.data;
              if (code === 101 || code === 150) {
                setPlayerError('Owner restricted external embedding for this official MV. Use the YouTube or Spotify links.');
              } else {
                setPlayerError('Playback unavailable offline or blocked. Open on YouTube or Spotify.');
              }
            },
          },
        });
      } catch {
        setIsBuffering(false);
        setPlayerError('YouTube IFrame API could not load (check internet connection).');
      }
    },
    [volume]
  );

  const playTrackById = useCallback(
    (trackId) => {
      const idx = TRACKS.findIndex((t) => t.id === trackId);
      if (idx === -1) return;
      setCurrentIndex(idx);
      setCurrentTime(0);
      setDuration(0);
      initOrLoad(TRACKS[idx], true);
    },
    [initOrLoad]
  );

  const togglePlay = useCallback(() => {
    if (!hasInteracted || !playerRef.current || !isReadyRef.current) {
      initOrLoad(currentTrack, true);
      return;
    }
    if (isPlaying) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  }, [hasInteracted, isPlaying, currentTrack, initOrLoad]);

  const nextTrack = useCallback(() => {
    const nextIdx = (currentIndex + 1) % TRACKS.length;
    setCurrentIndex(nextIdx);
    setCurrentTime(0);
    setDuration(0);
    initOrLoad(TRACKS[nextIdx], true);
  }, [currentIndex, initOrLoad]);

  const prevTrack = useCallback(() => {
    const prevIdx = (currentIndex - 1 + TRACKS.length) % TRACKS.length;
    setCurrentIndex(prevIdx);
    setCurrentTime(0);
    setDuration(0);
    initOrLoad(TRACKS[prevIdx], true);
  }, [currentIndex, initOrLoad]);

  const seekTo = useCallback((seconds) => {
    setCurrentTime(seconds);
    if (playerRef.current && isReadyRef.current) {
      playerRef.current.seekTo(seconds, true);
    }
  }, []);

  const changeVolume = useCallback((val) => {
    setVolume(val);
    if (playerRef.current && isReadyRef.current) {
      playerRef.current.setVolume(val);
      if (val > 0 && typeof playerRef.current.unMute === 'function') {
        playerRef.current.unMute();
        setIsMuted(false);
      }
    }
  }, []);

  const toggleMute = useCallback(() => {
    const p = playerRef.current;
    if (!p || !isReadyRef.current) return;
    if (isMuted) {
      p.unMute?.();
      p.setVolume?.(volume || 75);
      setIsMuted(false);
    } else {
      p.mute?.();
      setIsMuted(true);
    }
  }, [isMuted, volume]);

  const toggleVideo = useCallback(() => {
    autoOpenedForAdRef.current = false;
    setShowVideo((v) => !v);
  }, []);

  const closeVideo = useCallback(() => {
    autoOpenedForAdRef.current = false;
    setShowVideo(false);
  }, []);

  return (
    <PlayerContext.Provider
      value={{
        tracks: TRACKS,
        currentTrack,
        currentIndex,
        isPlaying,
        isBuffering,
        hasInteracted,
        playerError,
        currentTime,
        duration,
        volume,
        isExpanded,
        showVideo,
        isLikelyAd,
        isMuted,
        hostId: hostIdRef.current,
        setIsExpanded,
        setShowVideo,
        toggleVideo,
        closeVideo,
        toggleMute,
        playTrackById,
        togglePlay,
        nextTrack,
        prevTrack,
        seekTo,
        changeVolume,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used inside PlayerProvider');
  return ctx;
}
