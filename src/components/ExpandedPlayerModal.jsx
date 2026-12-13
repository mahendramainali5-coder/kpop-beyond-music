import React from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Minimize2,
  ExternalLink,
  Video,
} from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';

function formatTime(sec) {
  if (!sec || !Number.isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function ExpandedPlayerModal() {
  const {
    tracks,
    currentTrack,
    isPlaying,
    playerError,
    currentTime,
    duration,
    showVideo,
    isLikelyAd,
    setIsExpanded,
    toggleVideo,
    playTrackById,
    togglePlay,
    nextTrack,
    prevTrack,
    seekTo,
  } = usePlayer();

  return (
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
            <span className="badge badge-blue">
              {currentTrack.eraLabel} · {currentTrack.year}
            </span>
            <span className="player-sync-note">
              Authorized YouTube IFrame API · CD rotation synchronized to real play state
            </span>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setIsExpanded(false)}
          >
            <Minimize2 size={15} /> Minimize
          </button>
        </div>

        <div className="player-modal-grid">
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

            {isLikelyAd && (
              <div
                role="status"
                style={{
                  marginBottom: 12,
                  padding: '8px 12px',
                  borderRadius: 10,
                  border: '1px solid rgba(245, 158, 11, 0.55)',
                  background: 'rgba(245, 158, 11, 0.12)',
                  color: '#FCD34D',
                  fontSize: '0.8rem',
                }}
              >
                YouTube ad playing — click <strong>Skip</strong> in the corner video player or mute briefly.
              </div>
            )}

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
                onClick={toggleVideo}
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
                      decoding="async"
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
  );
}
