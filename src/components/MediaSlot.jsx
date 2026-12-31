import React from 'react';
import { Camera, Film, Mic } from 'lucide-react';

/**
 * Editorial placeholder slot for replaceable personal media.
 * Clearly communicates where to drop real photographs/videos/audio
 * without pretending to be an actual couple photograph.
 */
export default function MediaSlot({
  type = 'photo',
  label = 'Replace media',
  hint = '',
  compact = false,
}) {
  const Icon = type === 'video' ? Film : type === 'audio' ? Mic : Camera;

  return (
    <div className="media-slot" aria-label={label}>
      <Icon
        size={compact ? 18 : 24}
        strokeWidth={1.35}
        className="media-slot-icon"
        aria-hidden="true"
      />
      <span className="media-slot-code">{compact ? 'Your Photo' : 'Placeholder Slot'}</span>
      {!compact && label && <span className="media-slot-hint">{label}</span>}
      {!compact && hint && (
        <span className="media-slot-hint" style={{ opacity: 0.55, fontSize: '0.64rem' }}>
          {hint}
        </span>
      )}
    </div>
  );
}
