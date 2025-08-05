"use client"

import { useState } from "react"
import { Calendar, Clock, Zap, AlertTriangle, CheckCircle } from "lucide-react"

interface ScheduleEvent {
  date: string
  time: string
  platform: string
  event: string
  status: string
  priority: string
}

interface MissionClockProps {
  schedule: ScheduleEvent[]
}

export default function MissionClock({ schedule }: MissionClockProps) {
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return <CheckCircle className="w-6 h-6 text-green-400" />
      case "PRIORITY":
        return <AlertTriangle className="w-6 h-6 text-red-400" />
      default:
        return <Clock className="w-6 h-6 text-yellow-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PRIORITY":
        return "bg-red-500 text-black border-red-500"
      case "CONFIRMED":
        return "bg-green-500/20 text-green-400 border-green-500/50"
      default:
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "CRITICAL":
        return "text-red-400 border-red-500/50"
      case "HIGH":
        return "text-orange-400 border-orange-500/50"
      case "MEDIUM":
        return "text-yellow-400 border-yellow-500/50"
      default:
        return "text-green-400 border-green-500/50"
    }
  }

  return (
    <section id="mission-clock" className="min-h-screen flex items-center justify-center py-20 relative z-30">
      <div className="max-w-6xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-red-500 cyber-font mb-4">MISSION CLOCK</h2>
          <div className="text-gray-400 font-mono text-sm tracking-wider">LIVE BROADCAST MATRIX</div>
          <div className="flex items-center justify-center space-x-4 mt-4">
            <Calendar className="w-6 h-6 text-red-400 animate-pulse" />
            <div className="text-red-400 font-mono text-xs">SYNCHRONIZATION: ACTIVE</div>
          </div>
        </div>

        {/* Mission Control Dashboard */}
        <div className="bg-black/90 border-2 border-red-500/50 rounded-lg p-8 mb-12 backdrop-blur-sm relative overflow-hidden shadow-2xl shadow-red-500/20">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 via-transparent to-red-500/5"></div>

          {/* Dashboard Header */}
          <div className="relative z-10 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse"></div>
                <div className="text-red-400 font-mono text-sm tracking-wider">MISSION CONTROL INTERFACE</div>
              </div>
              <div className="text-gray-400 font-mono text-xs">CURRENT_TIME: {new Date().toLocaleTimeString()} JST</div>
            </div>

            {/* System Status Grid */}
            <div className="grid grid-cols-4 gap-4 mb-8">
              {[
                { label: "ACTIVE_MISSIONS", value: schedule.length.toString(), status: "ONLINE" },
                {
                  label: "PRIORITY_ALERTS",
                  value: schedule.filter((e) => e.priority === "CRITICAL").length.toString(),
                  status: "MONITORING",
                },
                { label: "UPLINK_STATUS", value: "STABLE", status: "CONNECTED" },
                { label: "SYNC_RATE", value: "99.7%", status: "OPTIMAL" },
              ].map((item, index) => (
                <div key={index} className="bg-black/60 border border-red-500/30 rounded p-3 text-center">
                  <div className="text-red-400 font-mono text-xs mb-1">{item.label}</div>
                  <div className="text-white font-bold text-lg cyber-font">{item.value}</div>
                  <div className="text-green-400 font-mono text-xs">{item.status}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mission Schedule */}
          <div className="relative z-10 space-y-6">
            <div className="text-red-400 font-mono text-sm mb-4 tracking-wider">SCHEDULED OPERATIONS</div>

            {schedule.map((event, index) => (
              <div
                key={index}
                onMouseEnter={() => handleGlitchHover(`mission-${index}`, true)}
                className={`bg-black/80 border border-red-500/30 rounded-lg p-6 backdrop-blur-sm relative group hover:border-red-500/60 transition-all duration-300 shadow-lg shadow-red-500/10 ${
                  glitchElements.has(`mission-${index}`) ? "animate-pulse" : ""
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 via-transparent to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-4">
                      {getStatusIcon(event.status)}
                      <div>
                        <h3 className="text-white font-bold text-lg cyber-font mb-1">{event.event}</h3>
                        <div className="text-gray-400 font-mono text-sm flex items-center space-x-4">
                          <span>{event.date}</span>
                          <span>•</span>
                          <span>{event.time}</span>
                          <span>•</span>
                          <span className="text-blue-400">{event.platform}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className={`px-4 py-2 rounded font-mono text-xs border ${getPriorityColor(event.priority)}`}>
                      {event.priority}
                    </div>
                    <div className={`px-4 py-2 rounded font-mono text-xs border ${getStatusColor(event.status)}`}>
                      {event.status}
                    </div>
                  </div>
                </div>

                {/* Mission Progress Bar */}
                <div className="mt-4 pt-4 border-t border-red-500/20">
                  <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-2">
                    <span>PREPARATION STATUS</span>
                    <span>{Math.floor(Math.random() * 40 + 60)}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-red-500 to-red-400 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${Math.floor(Math.random() * 40 + 60)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Holographic corners */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-red-400 opacity-60"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-red-400 opacity-60"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-red-400 opacity-60"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-red-400 opacity-60"></div>

                {glitchElements.has(`mission-${index}`) && (
                  <div className="absolute inset-0 border-2 border-red-300 rounded-lg opacity-100 animate-ping"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mission Control Actions */}
        <div className="flex justify-center space-x-6">
          <button
            onMouseEnter={() => handleGlitchHover("sync-schedule", true)}
            className={`px-8 py-4 bg-gradient-to-r from-red-500 to-red-600 text-black font-bold tracking-wider cyber-button relative group overflow-hidden shadow-lg shadow-red-500/50 ${
              glitchElements.has("sync-schedule") ? "animate-pulse" : ""
            }`}
            style={{ clipPath: "polygon(0 0, 95% 0, 100% 100%, 5% 100%)" }}
          >
            <span className="relative z-10 flex items-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>SYNC SCHEDULE</span>
            </span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
            {glitchElements.has("sync-schedule") && (
              <div className="absolute inset-0 border-2 border-red-300 opacity-100 animate-ping"></div>
            )}
          </button>

          <button
            onMouseEnter={() => handleGlitchHover("emergency-protocol", true)}
            className={`px-8 py-4 border-2 border-red-500 text-red-400 font-bold tracking-wider cyber-button relative group overflow-hidden ${
              glitchElements.has("emergency-protocol") ? "animate-pulse" : ""
            }`}
            style={{ clipPath: "polygon(5% 0, 100% 0, 95% 100%, 0% 100%)" }}
          >
            <span className="relative z-10 flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5" />
              <span>EMERGENCY PROTOCOL</span>
            </span>
            <div className="absolute inset-0 bg-red-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
            {glitchElements.has("emergency-protocol") && (
              <div className="absolute inset-0 border-2 border-red-300 opacity-100 animate-ping"></div>
            )}
          </button>
        </div>
      </div>
    </section>
  )
}
