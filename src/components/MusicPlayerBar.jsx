import React, { lazy, Suspense } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  ExternalLink,
  Video,
  X,
} from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import './MusicPlayerBar.css';

const ExpandedPlayerModal = lazy(() => import('./ExpandedPlayerModal'));

function formatTime(sec) {
  if (!sec || !Number.isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function MusicPlayerBar() {
  const {
    currentTrack,
    isPlaying,
    isBuffering,
    currentTime,
    duration,
    volume,
    isExpanded,
    showVideo,
    isLikelyAd,
    isMuted,
    hostId,
    setIsExpanded,
    toggleVideo,
    closeVideo,
    toggleMute,
    togglePlay,
    nextTrack,
    prevTrack,
    changeVolume,
  } = usePlayer();

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <>
      {isExpanded && (
        <Suspense fallback={null}>
          <ExpandedPlayerModal />
        </Suspense>
      )}

      {/* Single persistent YouTube IFrame container */}
      <div className={`yt-host-wrapper ${showVideo ? 'is-visible-stage' : 'is-audio-only'} ${isLikelyAd ? 'is-ad-stage' : ''}`}>
        {showVideo && (
          <div className="yt-stage-bar">
            <span className="font-mono" style={{ color: isLikelyAd ? '#FCD34D' : 'var(--text-silver)' }}>
              {isLikelyAd ? 'Ad playing — click Skip below' : 'YouTube Player (click Skip if ad plays)'}
            </span>
            <div className="yt-stage-actions">
              <button
                type="button"
                className="yt-stage-mute-btn"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                title={isMuted ? 'Unmute audio' : 'Mute ad audio'}
              >
                {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                <span>{isMuted ? 'Unmute' : 'Mute'}</span>
              </button>
              <button
                type="button"
                className="icon-btn-sm"
                onClick={closeVideo}
                aria-label="Hide video stage"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        )}
        <div id={hostId} />
      </div>

      {/* Persistent Mini-Player Dock */}
      <aside className="mini-player-dock" aria-label="Persistent music player">
        <div className="mini-progress-track">
          <div className="mini-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
        <div className="mini-player-inner container">
          <button
            type="button"
            className="mini-track-btn"
            onClick={() => setIsExpanded((v) => !v)}
            title="Expand full CD player and track queue"
          >
            <div className={`cd-disc cd-mini ${isPlaying ? 'is-spinning' : ''}`}>
              <img
                src={currentTrack.thumbnail}
                alt=""
                width={46}
                height={46}
                loading="lazy"
                decoding="async"
                className="cd-art"
              />
              <div className="cd-spindle-sm" />
            </div>
            <div className="mini-meta">
              <span className="mini-title">{currentTrack.title}</span>
              <span className="mini-artist">
                {currentTrack.artist} · {currentTrack.year}
                {isBuffering ? ' (loading…)' : ''}
              </span>
            </div>
          </button>

          <div className="mini-controls">
            <button
              type="button"
              className="icon-btn"
              onClick={prevTrack}
              aria-label="Previous track"
            >
              <SkipBack size={17} />
            </button>
            <button
              type="button"
              className="play-btn-sm"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause track' : 'Play track'}
            >
              {isPlaying ? <Pause size={17} /> : <Play size={17} />}
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={nextTrack}
              aria-label="Next track"
            >
              <SkipForward size={17} />
            </button>
          </div>

          <div className="mini-right">
            <span className="font-mono mini-time">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
            <label className="mini-volume" aria-label="Player volume">
              <Volume2 size={15} />
              <input
                type="range"
                min={0}
                max={100}
                value={volume}
                onChange={(e) => changeVolume(Number(e.target.value))}
              />
            </label>
            <button
              type="button"
              className={`mini-video-btn ${showVideo ? 'is-open' : ''} ${isLikelyAd ? 'is-ad-alert' : ''}`}
              onClick={toggleVideo}
              title="Show YouTube video stage to click Skip Ad or watch MV"
              aria-pressed={showVideo}
            >
              <Video size={13} />
              <span>{isLikelyAd ? 'Skip Ad' : showVideo ? 'Hide Video' : 'Video / Skip'}</span>
            </button>
            <a
              href={currentTrack.spotifyUrl}
              target="_blank"
              rel="noreferrer"
              className="mini-spotify-link"
              title="Open track on Spotify"
            >
              Spotify <ExternalLink size={12} />
            </a>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setIsExpanded((v) => !v)}
              aria-label={isExpanded ? 'Minimize player' : 'Expand player'}
              title="Open CD player & queue"
            >
              {isExpanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
