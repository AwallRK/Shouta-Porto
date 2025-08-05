"use client"

import { useState } from "react"
import Link from "next/link"
import { Mail, Twitter, Instagram, Youtube, Zap, Wifi, Shield, Send } from "lucide-react"

export default function CommsChannel() {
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

  const socialNetworks = [
    {
      icon: Twitter,
      platform: "TWITTER",
      handle: "@ShoutaWang",
      color: "text-blue-400",
      borderColor: "border-blue-500/50",
    },
    {
      icon: Instagram,
      platform: "INSTAGRAM",
      handle: "@shou.ta2006",
      color: "text-pink-400",
      borderColor: "border-pink-500/50",
    },
    {
      icon: Youtube,
      platform: "YOUTUBE",
      handle: "@ShoutaWang",
      color: "text-red-400",
      borderColor: "border-red-500/50",
    },
  ]

  return (
    <section id="comms-channel" className="min-h-screen flex items-center justify-center py-20 relative z-30">
      <div className="max-w-6xl mx-auto px-8 text-center">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-red-500 cyber-font mb-4">COMMS CHANNEL</h2>
          <div className="text-gray-400 font-mono text-sm tracking-wider">ESTABLISH SECURE UPLINK</div>
          <div className="flex items-center justify-center space-x-4 mt-4">
            <Wifi className="w-6 h-6 text-red-400 animate-pulse" />
            <div className="text-red-400 font-mono text-xs">COMMUNICATION ARRAY: ONLINE</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Social Networks Interface */}
          <div className="space-y-8">
            <div className="bg-black/90 border-2 border-red-500/50 rounded-lg p-8 backdrop-blur-sm relative overflow-hidden shadow-2xl shadow-red-500/20">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 via-transparent to-red-500/5"></div>

              <div className="relative z-10">
                <div className="flex items-center space-x-4 mb-8">
                  <Shield className="w-6 h-6 text-red-400" />
                  <h3 className="text-red-400 font-bold text-xl cyber-font">SOCIAL NETWORKS</h3>
                </div>

                <div className="space-y-6">
                  {socialNetworks.map((social) => {
                    const IconComponent = social.icon
                    return (
                      <Link
                        key={social.platform}
                        href="#"
                        onMouseEnter={() => handleGlitchHover(`social-${social.platform}`, true)}
                        className={`group relative block ${glitchElements.has(`social-${social.platform}`) ? "animate-pulse" : ""}`}
                      >
                        <div
                          className={`flex items-center space-x-6 p-4 bg-black/60 border ${social.borderColor} rounded-lg hover:bg-red-500/10 transition-all cyber-button`}
                        >
                          <div
                            className={`w-16 h-16 bg-black border-2 ${social.borderColor} rounded-lg flex items-center justify-center hover:bg-red-500/10 transition-all relative overflow-hidden`}
                          >
                            <IconComponent
                              className={`w-8 h-8 ${social.color} group-hover:text-red-300 transition-colors`}
                            />
                            <div className="absolute inset-0 border-2 border-red-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          </div>
                          <div className="text-left">
                            <div className="text-white font-bold text-lg cyber-font">{social.platform}</div>
                            <div className="text-gray-400 font-mono text-sm">{social.handle}</div>
                            <div className="text-green-400 font-mono text-xs">STATUS: ACTIVE</div>
                          </div>
                          <div className="ml-auto">
                            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                          </div>
                        </div>

                        {glitchElements.has(`social-${social.platform}`) && (
                          <div className="absolute inset-0 border-2 border-red-300 rounded-lg opacity-100 animate-ping"></div>
                        )}
                      </Link>
                    )
                  })}
                </div>

                {/* Network Statistics */}
                <div className="mt-8 pt-6 border-t border-red-500/30">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-red-400 font-mono text-xs">FOLLOWERS</div>
                      <div className="text-white font-bold text-lg cyber-font">127.3K</div>
                    </div>
                    <div>
                      <div className="text-red-400 font-mono text-xs">ENGAGEMENT</div>
                      <div className="text-white font-bold text-lg cyber-font">94.7%</div>
                    </div>
                    <div>
                      <div className="text-red-400 font-mono text-xs">REACH</div>
                      <div className="text-white font-bold text-lg cyber-font">2.1M</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Strategic Alliances Interface */}
          <div className="space-y-8">
            <div className="bg-black/90 border-2 border-red-500/50 rounded-lg p-8 backdrop-blur-sm relative overflow-hidden shadow-2xl shadow-red-500/20">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 via-transparent to-red-500/5"></div>

              <div className="relative z-10">
                <div className="flex items-center space-x-4 mb-8">
                  <Zap className="w-6 h-6 text-red-400" />
                  <h3 className="text-red-400 font-bold text-xl cyber-font">STRATEGIC ALLIANCES</h3>
                </div>

                <div className="space-y-6">
                  <p className="text-gray-300 leading-relaxed text-left">
                    For collaboration proposals and strategic alliances, initiate secure communication protocols through
                    the designated channel below. All transmissions are encrypted and monitored by advanced AI systems.
                  </p>

                  <div className="bg-black/60 border border-red-500/30 rounded-lg p-6">
                    <div className="text-red-400 font-mono text-sm mb-4">SECURE COMMUNICATION CHANNEL</div>
                    <Link
                      href="mailto:bo.korn15@gmail.com"
                      onMouseEnter={() => handleGlitchHover("business-email", true)}
                      className={`inline-flex items-center space-x-3 text-red-400 hover:text-red-300 transition-colors cyber-button group relative ${glitchElements.has("business-email") ? "animate-pulse" : ""
                        }`}
                    >
                      <Mail className="w-6 h-6" />
                      <span className="font-mono text-lg">bo.korn15@gmail.com</span>
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>

                      {glitchElements.has("business-email") && (
                        <div className="absolute inset-0 border-2 border-red-300 rounded opacity-100 animate-ping"></div>
                      )}
                    </Link>
                  </div>

                  {/* Communication Protocols */}
                  <div className="space-y-4">
                    <div className="text-red-400 font-mono text-sm">AVAILABLE PROTOCOLS</div>
                    {[
                      { protocol: "COLLABORATION_REQUEST", status: "ACTIVE", response: "24H" },
                      { protocol: "SPONSORSHIP_INQUIRY", status: "ACTIVE", response: "48H" },
                      { protocol: "MEDIA_INTERVIEW", status: "ACTIVE", response: "72H" },
                      { protocol: "TECHNICAL_SUPPORT", status: "PRIORITY", response: "12H" },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-black/40 border border-red-500/20 rounded"
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-2 h-2 rounded-full ${item.status === "PRIORITY" ? "bg-red-400" : "bg-green-400"} animate-pulse`}
                          ></div>
                          <span className="text-white font-mono text-sm">{item.protocol}</span>
                        </div>
                        <div className="text-gray-400 font-mono text-xs">RESPONSE: {item.response}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Actions */}
            <div className="flex space-x-4">
              <button
                onMouseEnter={() => handleGlitchHover("emergency-contact", true)}
                className={`flex-1 px-6 py-4 bg-gradient-to-r from-red-500 to-red-600 text-black font-bold tracking-wider cyber-button relative group overflow-hidden shadow-lg shadow-red-500/50 ${glitchElements.has("emergency-contact") ? "animate-pulse" : ""
                  }`}
                style={{ clipPath: "polygon(0 0, 95% 0, 100% 100%, 5% 100%)" }}
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  <Send className="w-5 h-5" />
                  <span>PRIORITY CHANNEL</span>
                </span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
                {glitchElements.has("emergency-contact") && (
                  <div className="absolute inset-0 border-2 border-red-300 opacity-100 animate-ping"></div>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* System Footer */}
        <div className="mt-16 pt-8 border-t border-red-500/30">
          <div className="bg-black/60 border border-red-500/30 rounded-lg p-6 backdrop-blur-sm">
            <div className="text-gray-400 font-mono text-sm mb-2">
              © 2025 SHOUTA WANG SYSTEMS. ALL PROTOCOLS RESERVED.
            </div>
            <div className="text-red-400 font-mono text-xs">MANUFACTURED IN THE DIGITAL REALM</div>
            <div className="text-green-400 font-mono text-xs mt-2">
              SYSTEM VERSION: v1.0.0 | UPTIME: 99.97% | STATUS: OPTIMAL
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
