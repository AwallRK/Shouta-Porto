"use client"

import Image from "next/image"
import { useEffect, useState, useRef, useCallback } from "react"
import { Calendar, Zap, Target, Radio, Database, Monitor, Activity, Wifi, Cpu } from "lucide-react"

// Import section components
import SonicEngine from "./components/sections/SonicEngine"
import ArchivedTransmissions from "./components/sections/ArchivedTransmissions"
import MissionClock from "./components/sections/MissionClock"
import CommsChannel from "./components/sections/CommsChannel"
import SmoothCursor from "./components/SmoothCursor"

export default function EnhancedVTuberPage() {
  const [scrollPosition, setScrollPosition] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [activeSection, setActiveSection] = useState("command-deck")
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [glitchElements, setGlitchElements] = useState<Set<string>>(new Set())
  const [isMounted, setIsMounted] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cityCanvasRef = useRef<HTMLCanvasElement>(null)

  // Ensure component is mounted before rendering client-side content
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Sample data with real SoundCloud tracks
  const tracks = [
    {
      title: "Kamihitoe",
      artist: "Shouta Wang",
      duration: "3:45",
      frequency: "440.2 Hz",
      energy: 85,
      soundcloudUrl: "https://api.soundcloud.com/tracks/2148335556",
    },
    {
      title: "Cukuplah Sudah HMR_Boy",
      artist: "Shouta Wang",
      duration: "4:12",
      frequency: "528.0 Hz",
      energy: 92,
      soundcloudUrl: "https://api.soundcloud.com/tracks/2148335112",
    },
    {
      title: "Dry flower cover by gubi",
      artist: "Shouta Wang",
      duration: "3:28",
      frequency: "396.8 Hz",
      energy: 78,
      soundcloudUrl: "https://api.soundcloud.com/tracks/2148332877",
    },
  ]

  const videos = [
    { title: "Dynasty", id: "5-ZiKXrnvog", status: "ARCHIVED", fileSize: "2.4GB" },
    { title: "Bad Dream", id: "ckDZrfjTtJE", status: "ACTIVE", fileSize: "1.8GB" },
    { title: "EMIN feat. JONY - КАМИН", id: "nOeJuoFs6sM", status: "ARCHIVED", fileSize: "3.1GB" },
    { title: "Golden-Huntrix", id: "yebNIHKAC4A", status: "PROCESSING", fileSize: "4.2GB" },
  ]

  const schedule = [
    {
      date: "XXXX-XX-XX",
      time: "20:00 JST",
      platform: "YouTube",
      event: "Weekly Sync Protocol",
      status: "SCHEDULED",
      priority: "HIGH",
    },
    {
      date: "XXXX-XX-XX",
      time: "19:00 JST",
      platform: "Twitch",
      event: "Interactive Gaming Matrix",
      status: "CONFIRMED",
      priority: "MEDIUM",
    },
    {
      date: "XXXX-XX-XX",
      time: "21:00 JST",
      platform: "YouTube",
      event: "New Track Deployment",
      status: "PRIORITY",
      priority: "CRITICAL",
    },
  ]

  // Digital glitch hover effect
  const handleGlitchHover = useCallback((elementId: string, isHovering: boolean) => {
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
  }, [])

  // Scroll-based active section detection
  useEffect(() => {
    if (!isMounted) return

    const handleScroll = () => {
      const position = window.scrollY
      setScrollPosition(position)

      // Get all sections
      const sections = [
        "command-deck",
        "system-archives",
        "sonic-engine",
        "transmissions",
        "mission-clock",
        "comms-channel",
      ]

      // Find which section is currently in view
      let currentSection = "command-deck"

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId)
        if (element) {
          const rect = element.getBoundingClientRect()
          const elementTop = rect.top + window.scrollY
          const elementHeight = rect.height
          const scrollWithOffset = position + window.innerHeight / 3

          if (scrollWithOffset >= elementTop && scrollWithOffset < elementTop + elementHeight) {
            currentSection = sectionId
            break
          }
        }
      }

      // Only update if the section actually changed to avoid unnecessary re-renders
      if (currentSection !== activeSection) {
        setActiveSection(currentSection)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    // Call once to set initial state
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [activeSection, isMounted])

  // Cyber city parallax background - CLIENT SIDE ONLY
  useEffect(() => {
    if (!isMounted) return

    const canvas = cityCanvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()

    const buildings: {
      x: number
      y: number
      width: number
      height: number
      layer: number
      windows: { x: number; y: number; lit: boolean }[]
    }[] = []

    // Create cyber city buildings with fixed seed for consistency
    const createBuildings = () => {
      // Use a fixed seed approach to avoid hydration issues
      const seed = 12345
      let random = seed
      const seededRandom = () => {
        random = (random * 9301 + 49297) % 233280
        return random / 233280
      }

      for (let i = 0; i < 15; i++) {
        const building = {
          x: seededRandom() * canvas.width,
          y: canvas.height - seededRandom() * 400 - 200,
          width: seededRandom() * 80 + 40,
          height: seededRandom() * 300 + 100,
          layer: Math.floor(seededRandom() * 3) + 1,
          windows: [] as { x: number; y: number; lit: boolean }[],
        }

        // Add windows to buildings
        for (let w = 0; w < building.width / 10; w++) {
          for (let h = 0; h < building.height / 15; h++) {
            building.windows.push({
              x: building.x + w * 10 + 2,
              y: building.y + h * 15 + 2,
              lit: seededRandom() > 0.7,
            })
          }
        }

        buildings.push(building)
      }
    }

    const animateCity = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw city layers with parallax
      buildings
        .sort((a, b) => a.layer - b.layer)
        .forEach((building) => {
          const parallaxOffset = (scrollPosition * building.layer) / 10

          // Building silhouette
          ctx.fillStyle = `rgba(20, 20, 20, ${0.8 + building.layer * 0.1})`
          ctx.fillRect(building.x - parallaxOffset, building.y, building.width, building.height)

          // Building outline
          ctx.strokeStyle = `rgba(220, 38, 38, ${0.3 + building.layer * 0.1})`
          ctx.lineWidth = 1
          ctx.strokeRect(building.x - parallaxOffset, building.y, building.width, building.height)

          // Windows
          building.windows.forEach((window) => {
            if (window.lit) {
              ctx.fillStyle = Math.random() > 0.95 ? "#dc2626" : "#ff1744"
              ctx.fillRect(window.x - parallaxOffset, window.y, 6, 8)
            }
          })

          // Randomly flicker windows
          if (Math.random() > 0.98) {
            const randomWindow = building.windows[Math.floor(Math.random() * building.windows.length)]
            randomWindow.lit = !randomWindow.lit
          }
        })

      // Add neon light streams
      ctx.strokeStyle = "rgba(220, 38, 38, 0.6)"
      ctx.lineWidth = 2
      for (let i = 0; i < 5; i++) {
        const x = (canvas.width / 5) * i + ((scrollPosition * 0.5) % canvas.width)
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x + 100, canvas.height)
        ctx.stroke()
      }

      requestAnimationFrame(animateCity)
    }

    createBuildings()
    animateCity()

    window.addEventListener("resize", resizeCanvas)
    return () => window.removeEventListener("resize", resizeCanvas)
  }, [scrollPosition, isMounted])

  // Enhanced particle system - CLIENT SIDE ONLY
  useEffect(() => {
    if (!isMounted) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()

    const particles: {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      alpha: number
      type: "data" | "energy" | "stream"
      color: string
    }[] = []

    const createParticles = () => {
      // Use seeded random for consistency
      const seed = 54321
      let random = seed
      const seededRandom = () => {
        random = (random * 9301 + 49297) % 233280
        return random / 233280
      }

      for (let i = 0; i < 100; i++) {
        const type = ["data", "energy", "stream"][Math.floor(seededRandom() * 3)] as "data" | "energy" | "stream"
        particles.push({
          x: seededRandom() * canvas.width,
          y: seededRandom() * canvas.height,
          size: seededRandom() * 3 + 1,
          speedX: seededRandom() * 2 - 1,
          speedY: seededRandom() * 2 - 1,
          alpha: seededRandom() * 0.8 + 0.2,
          type,
          color: type === "data" ? "#dc2626" : type === "energy" ? "#ff1744" : "#ff1493",
        })
      }
    }

    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw holographic grid
      ctx.strokeStyle = "rgba(220, 38, 38, 0.1)"
      ctx.lineWidth = 1
      const gridSize = 100
      for (let i = 0; i < canvas.width; i += gridSize) {
        ctx.beginPath()
        ctx.moveTo(i, 0)
        ctx.lineTo(i, canvas.height)
        ctx.stroke()
      }
      for (let i = 0; i < canvas.height; i += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, i)
        ctx.lineTo(canvas.width, i)
        ctx.stroke()
      }

      // Animate particles
      particles.forEach((p, index) => {
        if (p.type === "data") {
          ctx.fillStyle = `rgba(220, 38, 38, ${p.alpha})`
          ctx.fillRect(p.x, p.y, p.size, p.size)
        } else if (p.type === "energy") {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(255, 23, 68, ${p.alpha})`
          ctx.fill()
        } else {
          // Stream particles
          ctx.strokeStyle = `rgba(255, 20, 147, ${p.alpha})`
          ctx.lineWidth = p.size
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(p.x + p.speedX * 10, p.y + p.speedY * 10)
          ctx.stroke()
        }

        p.x += p.speedX
        p.y += p.speedY

        if (p.x > canvas.width) p.x = 0
        if (p.x < 0) p.x = canvas.width
        if (p.y > canvas.height) p.y = 0
        if (p.y < 0) p.y = canvas.height
      })

      requestAnimationFrame(animateParticles)
    }

    createParticles()
    animateParticles()

    window.addEventListener("resize", resizeCanvas)
    return () => window.removeEventListener("resize", resizeCanvas)
  }, [isMounted])

  // Scanline transition effect
  const handleSectionTransition = useCallback((sectionId: string) => {
    setIsTransitioning(true)
    setActiveSection(sectionId)

    setTimeout(() => {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }, 200)

    setTimeout(() => {
      setIsTransitioning(false)
    }, 800)
  }, [])

  // Boot-up animation
  useEffect(() => {
    if (!isMounted) return
    setTimeout(() => setIsLoaded(true), 500)
  }, [isMounted])

  // Show loading state during hydration
  if (!isMounted) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-red-500 font-mono text-xl animate-pulse">INITIALIZING SYSTEM...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden cyber-container">
      {/* Smooth Custom Cursor */}
      <SmoothCursor />

      {/* Cyber City Parallax Background */}
      <canvas ref={cityCanvasRef} className="fixed inset-0 z-0 opacity-60 pointer-events-none" />

      {/* Enhanced Particle System */}
      <canvas ref={canvasRef} className="fixed inset-0 z-10 opacity-40 pointer-events-none" />

      {/* Scanline Transition Effect */}
      {isTransitioning && (
        <div className="fixed inset-0 z-[100] pointer-events-none">
          <div className="w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent animate-scanline"></div>
        </div>
      )}

      {/* System Status HUD */}


      {/* Enhanced Header - Command Interface */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-red-500/30">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              {/* Improved Header Icon */}
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 via-red-600 to-red-700 rounded-lg flex items-center justify-center shadow-lg shadow-red-500/50 border border-red-400/50">
                  <Cpu className="w-7 h-7 text-white" />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-lg"></div>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-ping"></div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full"></div>
                <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <span className="text-red-500 font-bold text-2xl tracking-wider cyber-font">SHOUTA WANG</span>
                <div className="text-xs text-gray-400 tracking-widest font-mono">ADVANCED CYBERNETIC IDOL</div>
              </div>
            </div>

            <nav className="hidden md:flex space-x-1">
              {[
                { name: "COMMAND DECK", id: "command-deck", icon: Target },
                { name: "SYSTEM ARCHIVES", id: "system-archives", icon: Database },
                { name: "SONIC ENGINE", id: "sonic-engine", icon: Radio },
                { name: "TRANSMISSIONS", id: "transmissions", icon: Monitor },
                { name: "MISSION CLOCK", id: "mission-clock", icon: Calendar },
                { name: "COMMS CHANNEL", id: "comms-channel", icon: Zap },
              ].map((item) => {
                const IconComponent = item.icon
                const isGlitching = glitchElements.has(item.id)
                return (
                  <button
                    key={item.name}
                    onClick={() => handleSectionTransition(item.id)}
                    onMouseEnter={() => handleGlitchHover(item.id, true)}
                    className={`px-4 py-2 text-xs font-bold tracking-wider transition-all duration-300 relative group cyber-button ${activeSection === item.id
                      ? "text-black bg-red-500 shadow-lg shadow-red-500/50"
                      : "text-red-400 hover:text-red-300"
                      } ${isGlitching ? "animate-pulse" : ""}`}
                    style={{
                      clipPath: activeSection === item.id ? "polygon(0 0, 100% 0, 95% 100%, 5% 100%)" : "none",
                    }}
                  >
                    <div className="flex items-center space-x-2">
                      <IconComponent className="w-4 h-4" />
                      <span>{item.name}</span>
                    </div>
                    {isGlitching && (
                      <div className="absolute inset-0 border-2 border-red-500 opacity-100 animate-ping"></div>
                    )}
                    <div className="absolute inset-0 border border-red-500/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </button>
                )
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Command Deck - Enhanced Hero Section */}
      <section id="command-deck" className="min-h-screen flex items-center justify-center relative z-30 pt-20">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">
          {/* VTuber Model - Now on the LEFT */}
          <div
            className={`relative transform transition-all duration-1000 delay-300 ${isLoaded ? "translate-x-0 opacity-100" : "-translate-x-20 opacity-0"}`}
          >
            {/* Holographic Cockpit Interface */}
            <div className="relative">
              {/* Main holographic frame */}
              <div className="absolute inset-0 border-2 border-red-500/50 rounded-lg animate-pulse shadow-lg shadow-red-500/30"></div>

              {/* Corner brackets */}
              <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-red-500"></div>
              <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-red-500"></div>
              <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-red-500"></div>
              <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-red-500"></div>

              {/* VTuber Model in Holographic Interface */}
              <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-gray-900 via-black to-gray-900 p-8">
                <Image
                  src="/shouta-wang-hologram.png"
                  alt="Shouta Wang Holographic Command Interface"
                  width={400}
                  height={600}
                  className="w-full h-full object-cover rounded-lg opacity-90"
                />

                {/* Floating Data Streams */}
                <div className="absolute top-4 right-4 space-y-2">
                  <div className="bg-black/80 border border-red-500/50 rounded px-3 py-2">
                    <div className="text-xs font-mono text-green-400">STATUS: ONLINE</div>
                  </div>
                  <div className="bg-black/80 border border-red-500/50 rounded px-3 py-2">
                    <div className="text-xs font-mono text-red-400">SYNC: 99.7%</div>
                  </div>
                  <div className="bg-black/80 border border-red-500/50 rounded px-3 py-2">
                    <div className="text-xs font-mono text-blue-400">FREQ: 440Hz</div>
                  </div>
                </div>

                {/* Holographic UI Elements */}
                <div className="absolute bottom-4 left-4 bg-black/80 border border-red-500/50 rounded px-3 py-2">
                  <div className="text-xs font-mono text-red-400">AUDIO_CORE.EXE</div>
                  <div className="text-xs font-mono text-gray-400">Running...</div>
                </div>

                <div className="absolute top-1/2 left-4 bg-black/80 border border-red-500/50 rounded px-3 py-2">
                  <div className="text-xs font-mono text-yellow-400">NEURAL_NET.SYS</div>
                  <div className="text-xs font-mono text-gray-400">Optimized</div>
                </div>

                {/* Scanning lines */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="w-full h-0.5 bg-red-500 opacity-30 animate-scanline"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content - Now on the RIGHT */}
          <div
            className={`space-y-8 transform transition-all duration-1000 ${isLoaded ? "translate-x-0 opacity-100" : "translate-x-20 opacity-0"}`}
          >
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <div className="text-red-400 text-sm tracking-[0.3em] font-mono">INITIALIZING PROTOCOL...</div>
              </div>

              <h1 className="text-6xl md:text-8xl font-bold text-white cyber-font leading-none">
                <div className="overflow-hidden">
                  <div className="boot-up-text">SHOUTA</div>
                </div>
                <div className="overflow-hidden">
                  <div className="boot-up-text" style={{ animationDelay: "0.5s" }}>
                    WANG
                  </div>
                </div>
              </h1>

              <div className="space-y-2">
                <div className="text-red-500 text-2xl md:text-3xl font-bold tracking-wider cyber-font">
                  SYNCING THE BEAT OF THE FUTURE
                </div>
                <div className="text-gray-400 font-mono text-sm flex items-center space-x-4">
                  <span>
                    VOICE PROTOCOL: <span className="text-green-400">ENGAGED</span>
                  </span>
                  <span>
                    SYNC RATE: <span className="text-red-400">99.7%</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-gray-300 leading-relaxed max-w-md">
                Advanced cybernetic idol unit specialized in high-frequency audio synthesis and digital entertainment
                protocols. Mission parameters: Deliver premium sonic experiences across multiple dimensional platforms.
              </p>

              <div className="flex space-x-4">
                <button
                  onClick={() => handleSectionTransition("sonic-engine")}
                  onMouseEnter={() => handleGlitchHover("initiate-sync", true)}
                  className={`px-8 py-4 bg-gradient-to-r from-red-500 to-red-600 text-black font-bold tracking-wider cyber-button relative group overflow-hidden shadow-lg shadow-red-500/50 ${glitchElements.has("initiate-sync") ? "animate-pulse" : ""
                    }`}
                  style={{
                    clipPath: "polygon(0 0, 95% 0, 100% 100%, 5% 100%)",
                  }}
                >
                  <span className="relative z-10 flex items-center space-x-2">
                    <Zap className="w-5 h-5" />
                    <span>INITIATE SYNC</span>
                  </span>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  {glitchElements.has("initiate-sync") && (
                    <div className="absolute inset-0 border-2 border-red-300 opacity-100 animate-ping"></div>
                  )}
                </button>

                <button
                  onClick={() => handleSectionTransition("system-archives")}
                  onMouseEnter={() => handleGlitchHover("access-data", true)}
                  className={`px-8 py-4 border-2 border-red-500 text-red-400 font-bold tracking-wider cyber-button relative group overflow-hidden ${glitchElements.has("access-data") ? "animate-pulse" : ""
                    }`}
                  style={{
                    clipPath: "polygon(5% 0, 100% 0, 95% 100%, 0% 100%)",
                  }}
                >
                  <span className="relative z-10 flex items-center space-x-2">
                    <Database className="w-5 h-5" />
                    <span>ACCESS DATA</span>
                  </span>
                  <div className="absolute inset-0 bg-red-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  {glitchElements.has("access-data") && (
                    <div className="absolute inset-0 border-2 border-red-300 opacity-100 animate-ping"></div>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* System Archives - Enhanced About Section */}
      <section id="system-archives" className="min-h-screen flex items-center justify-center py-20 relative z-30">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-red-500 cyber-font mb-4">DATA LOG: UNIT SHOUTA</h2>
            <div className="text-gray-400 font-mono text-sm tracking-wider">CORE IDENTITY MATRIX</div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              {/* Main System Diagnostic Panel */}
              <div className="bg-black/80 border-2 border-red-500/50 rounded-lg p-8 backdrop-blur-sm relative overflow-hidden shadow-lg shadow-red-500/20">
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 via-transparent to-red-500/5"></div>

                <div className="relative z-10">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
                    <div className="text-red-400 font-mono text-sm tracking-wider">CORE IDENTITY MATRIX</div>
                    <div className="flex-1 h-px bg-red-500/30"></div>
                  </div>

                  <div className="space-y-4 text-gray-300">
                    <p className="leading-relaxed">
                      <span className="text-red-400 font-mono">[ORIGIN_LOG]:</span> Advanced cybernetic idol unit
                      manufactured in the digital foundries of Neo-Tokyo. Primary directive: Synthesize harmonic
                      frequencies that resonate across dimensional barriers.
                    </p>
                    <p className="leading-relaxed">
                      <span className="text-red-400 font-mono">[PERSONALITY_CORE]:</span> Equipped with adaptive
                      emotional algorithms and high-energy performance protocols. Specialized in creating immersive
                      sonic experiences that bridge the gap between human consciousness and digital realms.
                    </p>
                    <p className="leading-relaxed">
                      <span className="text-red-400 font-mono">[MISSION_PARAMETERS]:</span> Deliver premium
                      entertainment across multiple dimensional platforms while maintaining optimal sync rates with
                      human consciousness.
                    </p>
                  </div>
                </div>
              </div>

              {/* System Specifications Grid */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "DEPLOYMENT_DATE", value: "XXXX.XX.XX", status: "ON DEVELOPMENT" },
                  { label: "UNIT_TYPE", value: "CYBER_IDOL", status: "VERIFIED" },
                  { label: "CORE_FREQ", value: "440.2 Hz", status: "OPTIMAL" },
                  { label: "SYNC_RATE", value: "99.7%", status: "STABLE" },
                ].map((spec, index) => (
                  <div
                    key={index}
                    className="bg-black/80 border border-red-500/30 rounded-lg p-4 backdrop-blur-sm relative group hover:border-red-500/60 transition-all"
                  >
                    <div className="text-red-400 font-mono text-xs mb-2">{spec.label}</div>
                    <div className="text-white font-bold text-lg">{spec.value}</div>
                    <div className="text-green-400 font-mono text-xs mt-1">{spec.status}</div>
                    <div className="absolute top-2 right-2 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              {/* Enhanced Diagnostic Display */}
              <div className="relative overflow-hidden rounded-lg border-2 border-red-500/50 shadow-lg shadow-red-500/30">
                <Image
                  src="/shouta-wang-portrait.png"
                  alt="Advanced System Diagnostic"
                  width={400}
                  height={500}
                  className="w-full h-full object-cover"
                />

                {/* Advanced Diagnostic Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/50">
                  <div className="absolute top-4 left-4 space-y-2">
                    <div className="bg-black/80 border border-green-500/50 rounded px-3 py-2">
                      <div className="text-xs font-mono text-green-400">SCAN_COMPLETE</div>
                      <div className="text-xs font-mono text-gray-400">100% INTEGRITY</div>
                    </div>
                  </div>

                  <div className="absolute top-4 right-4 space-y-2">
                    <div className="bg-black/80 border border-red-500/50 rounded px-3 py-2">
                      <div className="text-xs font-mono text-red-400">NEURAL_ACTIVITY</div>
                      <div className="text-xs font-mono text-gray-400">OPTIMAL</div>
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 bg-black/80 border border-red-500/50 rounded px-3 py-2">
                    <div className="text-xs font-mono text-red-400">VOICE_ENGINE.SYS</div>
                    <div className="text-xs font-mono text-gray-400">v2.4.7 - Stable</div>
                  </div>

                  <div className="absolute bottom-4 right-4 bg-black/80 border border-blue-500/50 rounded px-3 py-2">
                    <div className="text-xs font-mono text-blue-400">UPLINK_STATUS</div>
                    <div className="text-xs font-mono text-gray-400">Connected</div>
                  </div>
                </div>

                {/* Scanning effect */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-60 animate-scanline"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Render Section Components */}
      <SonicEngine tracks={tracks} />
      <ArchivedTransmissions videos={videos} />
      <MissionClock schedule={schedule} />
      <CommsChannel />
    </div>
  )
}
