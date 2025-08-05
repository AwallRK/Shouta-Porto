"use client"

import { useState, useRef, useEffect } from "react"
import { Music, Radio, SkipBack, SkipForward } from "lucide-react"
import Link from "next/link"

interface Track {
  title: string
  artist: string
  duration: string
  frequency: string
  energy: number
  soundcloudUrl: string
}

interface SonicEngineProps {
  tracks: Track[]
}

export default function SonicEngine({ tracks }: SonicEngineProps) {
  const [currentTrack, setCurrentTrack] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [glitchElements, setGlitchElements] = useState<Set<string>>(new Set())
  const [isClient, setIsClient] = useState(false)
  const visualizerRef = useRef<HTMLDivElement>(null)

  // Ensure client-side only
  useEffect(() => {
    setIsClient(true)
  }, [])

  const handleGlitchHover = (elementId: string, isHovering: boolean) => {
    if (isHovering) {
      setGlitchElements((prev) => new Set(prev).add(elementId))
      setTimeout(() => {
        setGlitchElements((prev) => {
          const newSet = new Set(prev)
          newSet.delete(elementId)
          return newSet
        })
      }, 300)
    }
  }

  // Audio visualizer animation - CLIENT SIDE ONLY
  useEffect(() => {
    if (!isClient || !visualizerRef.current) return

    const bars = visualizerRef.current.children
    let animationId: number

    const animate = () => {
      if (isPlaying) {
        Array.from(bars).forEach((bar) => {
          const element = bar as HTMLElement
          const height = Math.random() * 60 + 10
          element.style.height = `${height}px`
          element.style.opacity = `${0.6 + Math.random() * 0.4}`
        })
      }
      animationId = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(animationId)
  }, [isPlaying, isClient])

  if (!isClient) {
    return <div>Loading...</div> // Prevent hydration mismatch
  }

  return (
    <section id="sonic-engine" className="min-h-screen flex items-center justify-center py-20 relative z-30">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-red-500 cyber-font mb-4">SONIC ENGINE</h2>
          <div className="text-gray-400 font-mono text-sm tracking-wider">AUDIO DATABASE INTERFACE</div>
          <div className="flex items-center justify-center space-x-4 mt-4">
            <Radio className="w-6 h-6 text-red-400 animate-pulse" />
            <div className="text-red-400 font-mono text-xs">FREQUENCY MODULATION: ACTIVE</div>
          </div>
        </div>

        {/* SoundCloud Player Interface */}
        <div className="bg-black/90 border-2 border-red-500/50 rounded-lg p-8 mb-12 backdrop-blur-sm relative overflow-hidden shadow-2xl shadow-red-500/20">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 via-transparent to-red-500/5"></div>

          {/* Holographic frame corners */}
          <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-red-400 opacity-60"></div>
          <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-red-400 opacity-60"></div>
          <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-red-400 opacity-60"></div>
          <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-red-400 opacity-60"></div>

          <div className="relative z-10">
            {/* Current Track Display */}
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-white cyber-font mb-2">{tracks[currentTrack].title}</h3>
              <div className="flex items-center justify-center space-x-6 text-sm">
                <span className="text-red-400 font-mono">ARTIST: {tracks[currentTrack].artist}</span>
                <span className="text-gray-400 font-mono">FREQ: {tracks[currentTrack].frequency}</span>
                <span className="text-blue-400 font-mono">ENERGY: {tracks[currentTrack].energy}%</span>
              </div>
            </div>

            {/* SoundCloud Embed */}
            <div className="mb-8 bg-black/60 border border-red-500/30 rounded-lg p-6">
              <div className="text-center mb-4">
                <div className="text-red-400 font-mono text-sm">LIVE AUDIO STREAM</div>
              </div>

              <div className="cyber-soundcloud-container">
                <iframe
                  width="100%"
                  height="300"
                  scrolling="no"
                  frameBorder="no"
                  allow="autoplay"
                  src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(tracks[currentTrack].soundcloudUrl)}&color=%23dc2626&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true`}
                  className="rounded-lg border border-red-500/30"
                ></iframe>
              </div>
            </div>

            {/* Track Navigation */}
            <div className="flex items-center justify-center space-x-6 mb-8">
              <button
                onClick={() => setCurrentTrack(Math.max(0, currentTrack - 1))}
                className="w-12 h-12 bg-gray-800 border border-red-500/50 rounded-full flex items-center justify-center hover:bg-red-500/20 transition-all cyber-button"
              >
                <SkipBack className="w-6 h-6 text-red-400" />
              </button>

              <div className="text-red-400 font-mono text-sm">
                TRACK {currentTrack + 1} OF {tracks.length}
              </div>

              <button
                onClick={() => setCurrentTrack(Math.min(tracks.length - 1, currentTrack + 1))}
                className="w-12 h-12 bg-gray-800 border border-red-500/50 rounded-full flex items-center justify-center hover:bg-red-500/20 transition-all cyber-button"
              >
                <SkipForward className="w-6 h-6 text-red-400" />
              </button>
            </div>

            {/* Enhanced Track List */}
            <div className="space-y-2">
              <div className="text-red-400 font-mono text-sm mb-4 tracking-wider">TRACK DATABASE</div>
              {tracks.map((track, index) => (
                <div
                  key={index}
                  onClick={() => setCurrentTrack(index)}
                  onMouseEnter={() => handleGlitchHover(`track-${index}`, true)}
                  className={`flex justify-between items-center p-4 rounded cursor-pointer transition-all cyber-button relative group ${currentTrack === index
                      ? "bg-red-500/20 border-2 border-red-500/50 shadow-lg shadow-red-500/20"
                      : "hover:bg-gray-800/50 border-2 border-transparent hover:border-red-500/30"
                    } ${glitchElements.has(`track-${index}`) ? "animate-pulse" : ""}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-red-500/20 rounded border border-red-500/50 flex items-center justify-center">
                      <Music className="w-5 h-5 text-red-400" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">{track.title}</div>
                      <div className="text-gray-400 text-sm font-mono flex items-center space-x-4">
                        <span>{track.frequency}</span>
                        <span>•</span>
                        <span>ENERGY: {track.energy}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-gray-400 font-mono text-sm">{track.duration}</div>

                  {currentTrack === index && (
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    </div>
                  )}

                  {glitchElements.has(`track-${index}`) && (
                    <div className="absolute inset-0 border-2 border-red-300 rounded opacity-100 animate-ping"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* External Platform Links */}
        <div className="text-center">
          <div className="text-gray-400 font-mono text-sm mb-6 tracking-wider">EXTERNAL AUDIO REPOSITORIES</div>
          <div className="flex justify-center space-x-6 flex-wrap gap-4">
            {["SOUNDCLOUD", "SPOTIFY", "APPLE MUSIC", "YOUTUBE MUSIC"].map((platform) => (
              <Link
                key={platform}
                href={platform === "SOUNDCLOUD" ? "https://soundcloud.com/shouta-wang" : "#"}
                target="_blank"
                onMouseEnter={() => handleGlitchHover(`platform-${platform}`, true)}
                className={`px-6 py-3 border border-red-500/50 text-red-400 rounded font-mono text-sm hover:bg-red-500/10 transition-all cyber-button relative group ${glitchElements.has(`platform-${platform}`) ? "animate-pulse" : ""
                  }`}
                style={{
                  clipPath: "polygon(10% 0, 90% 0, 100% 100%, 0% 100%)",
                }}
              >
                <span className="relative z-10">{platform}</span>
                <div className="absolute inset-0 border border-red-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                {glitchElements.has(`platform-${platform}`) && (
                  <div className="absolute inset-0 border-2 border-red-300 opacity-100 animate-ping"></div>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
