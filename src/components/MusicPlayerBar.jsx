import React from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Maximize2,
  Minimize2,
  ExternalLink,
  Disc3,
  Video,
  X,
} from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import './MusicPlayerBar.css';

function formatTime(sec) {
  if (!sec || !Number.isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function MusicPlayerBar() {
  const {
    tracks,
    currentTrack,
    isPlaying,
    isBuffering,
    playerError,
    currentTime,
    duration,
    volume,
    isExpanded,
    showVideo,
    hostId,
    setIsExpanded,
    setShowVideo,
    playTrackById,
    togglePlay,
    nextTrack,
    prevTrack,
    seekTo,
    changeVolume,
  } = usePlayer();

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <>
      {/* Expanded Spotify/Museum Now-Playing Drawer */}
      {isExpanded && (
        <div
          className="player-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded Music Archive Player"
        >
          <div
            className="player-modal"
            style={{
              background: `radial-gradient(circle at 20% 20%, color-mix(in srgb, ${currentTrack.accentColor} 22%, #0F1424), #080B14 78%)`,
            }}
          >
            <div className="player-modal-top">
              <div>
                <span className="badge badge-blue">{currentTrack.eraLabel} · {currentTrack.year}</span>
                <span className="player-sync-note">
                  Authorized YouTube IFrame API · CD rotation synchronized to real play state
                </span>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setIsExpanded(false)}
                aria-label="Minimize music player"
              >
                <Minimize2 size={15} /> Minimize
              </button>
            </div>

            <div className="player-modal-grid">
              {/* Left: Rotating CD & Artwork */}
              <div className="player-stage-col">
                <div className="cd-turntable">
                  <div className={`cd-disc cd-large ${isPlaying ? 'is-spinning' : ''}`}>
                    <img
                      src={currentTrack.thumbnail}
                      alt={`${currentTrack.artist} — ${currentTrack.title} official artwork`}
                      className="cd-art"
                    />
                    <div className="cd-grooves" />
                    <div className="cd-spindle" />
                  </div>
                </div>

                <div className="player-track-meta">
                  <h2>{currentTrack.title}</h2>
                  <p className="player-artist">{currentTrack.artist}</p>
                  <p className="player-context">{currentTrack.contextNote}</p>
                  <p className="font-mono player-bpm">{currentTrack.bpmNote}</p>
                </div>

                {playerError && (
                  <div className="player-error-box" role="alert">
                    {playerError}
                  </div>
                )}

                <div className="player-scrub-row">
                  <span className="font-mono time-label">{formatTime(currentTime)}</span>
                  <input
                    type="range"
                    min={0}
                    max={Math.max(1, Math.floor(duration))}
                    value={Math.floor(currentTime)}
                    onChange={(e) => seekTo(Number(e.target.value))}
                    aria-label="Seek track position"
                    className="scrub-range"
                  />
                  <span className="font-mono time-label">{formatTime(duration)}</span>
                </div>

                <div className="player-controls-row">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={prevTrack}
                    aria-label="Previous track"
                  >
                    <SkipBack size={20} />
                  </button>
                  <button
                    type="button"
                    className="play-btn-lg"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause track' : 'Play track'}
                  >
                    {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={nextTrack}
                    aria-label="Next track"
                  >
                    <SkipForward size={20} />
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${showVideo ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setShowVideo((v) => !v)}
                  >
                    <Video size={14} /> {showVideo ? 'Hide MV' : 'Show MV'}
                  </button>
                </div>

                <div className="player-external-links">
                  <a
                    href={currentTrack.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    Open on YouTube <ExternalLink size={13} />
                  </a>
                  <a
                    href={currentTrack.spotifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    Open in Spotify <ExternalLink size={13} />
                  </a>
                </div>
              </div>

              {/* Right: Curated Historical Queue */}
              <div className="player-queue-col">
                <div className="queue-header">
                  <h3>Exhibition Audio Archive ({tracks.length} tracks)</h3>
                  <span className="font-mono text-muted">1992–2024</span>
                </div>
                <div className="queue-list" role="list">
                  {tracks.map((track) => {
                    const active = track.id === currentTrack.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        role="listitem"
                        className={`queue-item ${active ? 'is-active' : ''}`}
                        onClick={() => playTrackById(track.id)}
                      >
                        <img
                          src={track.thumbnail}
                          alt=""
                          loading="lazy"
                          className="queue-thumb"
                        />
                        <div className="queue-info">
                          <span className="queue-title">{track.title}</span>
                          <span className="queue-sub">
                            {track.artist} · {track.year}
                          </span>
                        </div>
                        <span className="font-mono queue-era">{track.eraLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Single persistent YouTube IFrame container (never unmounted so playback persists across routes) */}
      <div className={`yt-host-wrapper ${isExpanded && showVideo ? 'is-visible-stage' : 'is-audio-only'}`}>
        {isExpanded && showVideo && (
          <div className="yt-stage-bar">
            <span className="font-mono">Official YouTube Embed</span>
            <button
              type="button"
              className="icon-btn-sm"
              onClick={() => setShowVideo(false)}
              aria-label="Hide video stage"
            >
              <X size={14} />
            </button>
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
            aria-label="Expand music archive player"
          >
            <div className={`cd-disc cd-mini ${isPlaying ? 'is-spinning' : ''}`}>
              <img src={currentTrack.thumbnail} alt="" className="cd-art" />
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
              aria-label={isPlaying ? 'Pause' : 'Play'}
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
