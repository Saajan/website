import { useEffect, useState } from 'react'
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react'

interface MixTrack {
  title: string
  artist: string
  bpm: string
  duration: number
}

const tracks: MixTrack[] = [
  {
    title: 'Shakaleshpur NYE Set (Live Mix)',
    artist: 'The Beatlog',
    bpm: '124 BPM',
    duration: 184,
  },
  {
    title: 'Western Ghats Afterhours',
    artist: 'The Beatlog',
    bpm: '122 BPM',
    duration: 218,
  },
  {
    title: 'Midnight Pulse Session',
    artist: 'The Beatlog',
    bpm: '126 BPM',
    duration: 196,
  },
]

const BAR_HEIGHTS = [
  32, 54, 42, 76, 60, 88, 52, 68, 92, 48, 72, 84, 58, 96, 64, 78, 44, 86, 62, 70, 50, 82, 46, 38,
]

export function MusicPlayer() {
  const [trackIndex, setTrackIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(32)

  const currentTrack = tracks[trackIndex]

  useEffect(() => {
    if (!isPlaying) return
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= currentTrack.duration) {
          setTrackIndex((idx) => (idx + 1) % tracks.length)
          return 0
        }
        return prev + 1
      })
    }, 1000)
    return () => window.clearInterval(interval)
  }, [isPlaying, currentTrack.duration])

  const handleStepTrack = (delta: number) => {
    setTrackIndex((idx) => (idx + delta + tracks.length) % tracks.length)
    setProgress(0)
  }

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60)
    const remainingSecs = secs % 60
    return `${mins}:${remainingSecs < 10 ? '0' : ''}${remainingSecs}`
  }

  return (
    <div className={`deck-panel ${isPlaying ? 'is-playing' : ''}`}>
      <div className="deck-artwork-stage">
        <img
          src="/images/beatlog-sleeve.jpg"
          alt="Carved espresso ceramic soundwave sleeve artwork for The Beatlog"
          className="deck-sleeve-bg"
        />
        <div className="deck-platter" aria-hidden="true">
          <div className="deck-label">
            <img src="/images/beatlog-sleeve.jpg" alt="" />
            <span className="deck-spindle" />
          </div>
        </div>
        <div className="deck-tonearm" aria-hidden="true" />
      </div>

      <div className="deck-track-header">
        <h3 className="deck-track-title">{currentTrack.title}</h3>
        <span className="deck-track-bpm">{currentTrack.bpm}</span>
      </div>
      <p className="deck-track-artist">{currentTrack.artist}</p>

      <div className="deck-visualizer" aria-hidden="true">
        {BAR_HEIGHTS.map((height, index) => (
          <div
            key={index}
            className="deck-bar"
            style={{
              height: isPlaying ? `${height}%` : '22%',
              animationDelay: isPlaying ? `${(index % 6) * 0.11}s` : '0s',
            }}
          />
        ))}
      </div>

      <div className="deck-scrubber-row">
        <span className="deck-time">{formatTime(progress)}</span>
        <input
          type="range"
          min={0}
          max={currentTrack.duration}
          value={progress}
          onChange={(event) => setProgress(Number(event.target.value))}
          aria-label="Seek mix playback position"
          className="deck-range"
        />
        <span className="deck-time deck-time-end">{formatTime(currentTrack.duration)}</span>
      </div>

      <div className="deck-controls">
        <button
          type="button"
          className="deck-btn"
          onClick={() => handleStepTrack(-1)}
          aria-label="Previous mix"
        >
          <SkipBack size={18} />
        </button>
        <button
          type="button"
          className="deck-btn deck-btn-play"
          onClick={() => setIsPlaying((playing) => !playing)}
          aria-label={isPlaying ? 'Pause mix preview' : 'Play mix preview'}
        >
          {isPlaying ? (
            <Pause size={20} fill="currentColor" />
          ) : (
            <Play size={20} fill="currentColor" />
          )}
        </button>
        <button
          type="button"
          className="deck-btn"
          onClick={() => handleStepTrack(1)}
          aria-label="Next mix"
        >
          <SkipForward size={18} />
        </button>
      </div>
    </div>
  )
}
