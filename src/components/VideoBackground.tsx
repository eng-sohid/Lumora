import { useEffect, useRef } from 'react'
import { ASSETS } from '../constants'

export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    const playback = video.play()
    if (playback && typeof playback.catch === 'function') playback.catch(() => undefined)
  }, [])

  return (
    <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: '50% 60%' }}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={ASSETS.poster}
        src={ASSETS.video}
      />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(6,48,95,.55) 0%, rgba(6,48,95,0) 55%)' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(60% 45% at 50% 46%, rgba(6,48,95,.35), transparent 70%)' }} />
      <div className="absolute inset-x-0 bottom-0 h-32" style={{ background: 'linear-gradient(0deg, rgba(6,48,95,.3), transparent)' }} />
    </div>
  )
}
