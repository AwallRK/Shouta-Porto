"use client"

import { useState } from "react"
import { Monitor, Play, Download, Eye } from "lucide-react"

interface Video {
  title: string
  id: string
  status: string
  fileSize: string
}

interface ArchivedTransmissionsProps {
  videos: Video[]
}

export default function ArchivedTransmissions({ videos }: ArchivedTransmissionsProps) {
  const [glitchElements, setGlitchElements] = useState<Set<string>>(new Set())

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "text-green-400 border-green-500/50"
      case "PROCESSING":
        return "text-yellow-400 border-yellow-500/50"
      case "ARCHIVED":
        return "text-gray-400 border-gray-500/50"
      default:
        return "text-red-400 border-red-500/50"
    }
  }

  return (
    <section id="transmissions" className="min-h-screen flex items-center justify-center py-20 relative z-30">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-red-500 cyber-font mb-4">ARCHIVED TRANSMISSIONS</h2>
          <div className="text-gray-400 font-mono text-sm tracking-wider">VISUAL PLAYBACK MATRIX</div>
          <div className="flex items-center justify-center space-x-4 mt-4">
            <Monitor className="w-6 h-6 text-red-400 animate-pulse" />
            <div className="text-red-400 font-mono text-xs">TRANSMISSION ARRAY: ONLINE</div>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {videos.map((video, index) => (
            <div
              key={index}
              onMouseEnter={() => handleGlitchHover(`video-${index}`, true)}
              className={`relative group ${glitchElements.has(`video-${index}`) ? "animate-pulse" : ""}`}
            >
              {/* Terminal-style Video Container */}
              <div className="relative overflow-hidden rounded-lg border-2 border-red-500/30 bg-black/80 backdrop-blur-sm hover:border-red-500/60 transition-all duration-300 shadow-lg shadow-red-500/10">
                {/* Terminal Header */}
                <div className="bg-black/90 border-b border-red-500/30 p-3 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex space-x-1">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="text-red-400 font-mono text-xs">
                      TRANSMISSION_{String(index + 1).padStart(3, "0")}.mp4
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded font-mono text-xs border ${getStatusColor(video.status)}`}>
                    {video.status}
                  </div>
                </div>

                {/* Video Player */}
                <div className="aspect-video bg-gray-900 relative group">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    className="w-full h-full"
                    allowFullScreen
                  />

                  {/* Holographic Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="absolute top-4 left-4 bg-black/80 border border-red-500/50 rounded px-3 py-2">
                      <div className="text-xs font-mono text-red-400">FILE_STATUS</div>
                      <div className={`text-xs font-mono ${getStatusColor(video.status).split(" ")[0]}`}>
                        {video.status}
                      </div>
                    </div>

                    <div className="absolute top-4 right-4 bg-black/80 border border-red-500/50 rounded px-3 py-2">
                      <div className="text-xs font-mono text-red-400">FILE_SIZE</div>
                      <div className="text-xs font-mono text-gray-400">{video.fileSize}</div>
                    </div>

                    <div className="absolute bottom-4 left-4 bg-black/80 border border-red-500/50 rounded px-3 py-2">
                      <div className="text-xs font-mono text-red-400">CODEC</div>
                      <div className="text-xs font-mono text-gray-400">H.264/AAC</div>
                    </div>
                  </div>

                  {/* Scanning Lines */}
                  <div className="absolute inset-0 pointer-events-none opacity-20">
                    <div className="w-full h-0.5 bg-red-500 opacity-60 animate-scanline"></div>
                  </div>
                </div>

                {/* Video Info Panel */}
                <div className="p-4 bg-black/60">
                  <h3 className="text-white font-semibold mb-2 group-hover:text-red-400 transition-colors cyber-font">
                    {video.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div className="text-gray-400 font-mono text-xs">
                      TRANSMISSION_ID: {String(index + 1).padStart(3, "0")}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 bg-red-500/20 border border-red-500/50 rounded hover:bg-red-500/30 transition-all cyber-button">
                        <Play className="w-4 h-4 text-red-400" />
                      </button>
                      <button className="p-2 bg-red-500/20 border border-red-500/50 rounded hover:bg-red-500/30 transition-all cyber-button">
                        <Eye className="w-4 h-4 text-red-400" />
                      </button>
                      <button className="p-2 bg-red-500/20 border border-red-500/50 rounded hover:bg-red-500/30 transition-all cyber-button">
                        <Download className="w-4 h-4 text-red-400" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Holographic Frame Effects */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-red-400 opacity-60"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-red-400 opacity-60"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-red-400 opacity-60"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-red-400 opacity-60"></div>

                {glitchElements.has(`video-${index}`) && (
                  <div className="absolute inset-0 border-2 border-red-300 rounded-lg opacity-100 animate-ping"></div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Transmission Statistics */}
        <div className="mt-16 grid md:grid-cols-4 gap-6">
          {[
            { label: "TOTAL_TRANSMISSIONS", value: videos.length.toString().padStart(3, "0"), unit: "FILES" },
            {
              label: "ACTIVE_STREAMS",
              value: videos
                .filter((v) => v.status === "ACTIVE")
                .length.toString()
                .padStart(2, "0"),
              unit: "LIVE",
            },
            { label: "ARCHIVED_DATA", value: "12.7", unit: "GB" },
            { label: "UPTIME", value: "99.9", unit: "%" },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-black/80 border border-red-500/30 rounded-lg p-4 backdrop-blur-sm text-center"
            >
              <div className="text-red-400 font-mono text-xs mb-2">{stat.label}</div>
              <div className="text-white font-bold text-2xl cyber-font">{stat.value}</div>
              <div className="text-gray-400 font-mono text-xs">{stat.unit}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
