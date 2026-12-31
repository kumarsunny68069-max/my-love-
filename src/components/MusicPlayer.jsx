import React from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { MUSIC_CONFIG } from '../data/media';

/**
 * Floating persistent music controller.
 * Actual HTML5 <audio> element lives in App.jsx so playback stays uninterrupted
 * across every chapter scroll, modal, and transition.
 */
export default function MusicPlayer({
  isPlaying,
  isMuted,
  volume,
  audioError,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
}) {
  return (
    <aside className="music-player-dock" aria-label="Background music controls">
      <button
        type="button"
        className="music-ctrl-btn"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      >
        {isPlaying ? <Pause size={16} strokeWidth={1.9} /> : <Play size={16} strokeWidth={1.9} style={{ marginLeft: 2 }} />}
      </button>

      <div className="music-label-wrap">
        <span className="music-label-title">
          <Music size={10} style={{ display: 'inline', marginRight: 4, verticalAlign: '-1px' }} />
          {MUSIC_CONFIG.title}
        </span>
        <span className="music-label-state">
          {audioError ? 'Add audio file' : isPlaying ? (isMuted ? 'Muted' : 'Playing') : 'Paused'}
        </span>
      </div>

      <button
        type="button"
        className="music-ctrl-btn subtle"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
      >
        {isMuted || volume === 0 ? <VolumeX size={15} strokeWidth={1.7} /> : <Volume2 size={15} strokeWidth={1.7} />}
      </button>

      <input
        type="range"
        className="music-volume-slider"
        min="0"
        max="1"
        step="0.02"
        value={isMuted ? 0 : volume}
        onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
        aria-label="Music volume"
      />
    </aside>
  );
}
