"use client"

import { useEffect, useRef, useState } from "react"

export default function SmoothCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const [isMounted, setIsMounted] = useState(false)

  // Ensure this only runs on client side
  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return

    const cursor = cursorRef.current
    const cursorDot = cursorDotRef.current

    if (!cursor || !cursorDot) return

    let mouseX = 0
    let mouseY = 0
    let cursorX = 0
    let cursorY = 0

    // Update mouse position immediately
    const updateMousePosition = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    // Smooth cursor animation using requestAnimationFrame
    const animateCursor = () => {
      // Smooth interpolation for main cursor
      cursorX += (mouseX - cursorX) * 0.1
      cursorY += (mouseY - cursorY) * 0.1

      // Apply transforms directly to avoid React re-renders
      cursor.style.transform = `translate3d(${cursorX - 16}px, ${cursorY - 16}px, 0)`
      cursorDot.style.transform = `translate3d(${mouseX - 2}px, ${mouseY - 2}px, 0)`

      requestAnimationFrame(animateCursor)
    }

    // Start the animation loop
    animateCursor()

    // Add event listeners
    document.addEventListener("mousemove", updateMousePosition, { passive: true })

    return () => {
      document.removeEventListener("mousemove", updateMousePosition)
    }
  }, [isMounted])

  if (!isMounted) {
    return null // Don't render on server
  }

  return (
    <>
      {/* Main holographic cursor */}
      <div
        ref={cursorRef}
        className="fixed w-8 h-8 pointer-events-none z-[9999] mix-blend-screen"
        style={{
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      >
        <div className="relative w-full h-full">
          <div className="absolute inset-0 border-2 border-red-500 rounded-full opacity-80 animate-pulse"></div>
          <div className="absolute top-0 left-1/2 w-0.5 h-3 bg-red-500 transform -translate-x-1/2"></div>
          <div className="absolute bottom-0 left-1/2 w-0.5 h-3 bg-red-500 transform -translate-x-1/2"></div>
          <div className="absolute left-0 top-1/2 w-3 h-0.5 bg-red-500 transform -translate-y-1/2"></div>
          <div className="absolute right-0 top-1/2 w-3 h-0.5 bg-red-500 transform -translate-y-1/2"></div>
          <div className="absolute inset-2 border border-red-400 rounded-full opacity-40 animate-spin"></div>
        </div>
      </div>

      {/* Instant dot cursor */}
      <div
        ref={cursorDotRef}
        className="fixed w-1 h-1 bg-red-500 rounded-full pointer-events-none z-[9999] mix-blend-screen"
        style={{
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      ></div>
    </>
  )
}
