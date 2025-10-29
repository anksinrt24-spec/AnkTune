"use client"

import { Play } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Sound Wave Visualization */}
        <div className="absolute inset-0 flex items-center justify-center gap-1 opacity-20">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="w-1 bg-gradient-to-t from-primary to-secondary rounded-full wave-animation"
              style={{
                height: `${Math.random() * 200 + 50}px`,
                animationDelay: `${i * 0.05}s`,
              }}
            />
          ))}
        </div>

        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/30 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-balance">
          <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-gradient">
            Feel the Rhythm with AnkTune
          </span>
          <span className="ml-4 inline-block float-animation">🎧</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto text-balance">
          Discover millions of songs, create playlists, and connect with artists from around the world
        </p>

        {/* Animated Play Button */}
        <div className="flex justify-center">
          <Button
            size="lg"
            className="relative group w-24 h-24 rounded-full bg-gradient-to-r from-primary to-secondary hover:scale-110 transition-transform duration-300 pulse-glow"
          >
            <Play className="w-10 h-10 fill-current" />
            <div className="absolute inset-0 rounded-full border-4 border-primary/50 animate-ping" />
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto">
          {[
            { label: "Songs", value: "100M+" },
            { label: "Artists", value: "50K+" },
            { label: "Users", value: "10M+" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
