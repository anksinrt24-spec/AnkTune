"use client"

import { Play, Heart } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const tracks = [
  {
    id: 1,
    title: "Midnight Dreams",
    artist: "Luna Wave",
    duration: "3:45",
    image: "/electronic-music-album-cover-neon.png",
  },
  {
    id: 2,
    title: "Electric Pulse",
    artist: "DJ Nexus",
    duration: "4:12",
    image: "/edm-album-cover-blue-purple.jpg",
  },
  {
    id: 3,
    title: "Neon Nights",
    artist: "Synthwave",
    duration: "3:58",
    image: "/synthwave-album-art-retro.jpg",
  },
  {
    id: 4,
    title: "Digital Love",
    artist: "Cyber Soul",
    duration: "4:30",
    image: "/futuristic-music-cover-art.jpg",
  },
  {
    id: 5,
    title: "Bass Drop",
    artist: "Beat Master",
    duration: "3:22",
    image: "/bass-music-album-cover-dark.jpg",
  },
  {
    id: 6,
    title: "Starlight",
    artist: "Cosmic Vibes",
    duration: "4:05",
    image: "/space-music-album-cover-stars.jpg",
  },
]

export function TrendingTracks() {
  return (
    <section id="explore" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Trending Tracks
          </h2>
          <p className="text-muted-foreground text-lg">The hottest music right now</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tracks.map((track) => (
            <Card
              key={track.id}
              className="group relative overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300 hover:scale-105"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={track.image || "/placeholder.svg"}
                  alt={track.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button size="icon" className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90 pulse-glow">
                    <Play className="w-8 h-8 fill-current" />
                  </Button>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1 text-foreground">{track.title}</h3>
                <p className="text-muted-foreground text-sm mb-3">{track.artist}</p>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{track.duration}</span>
                  <Button variant="ghost" size="icon" className="hover:text-primary">
                    <Heart className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
