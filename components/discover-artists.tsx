"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { UserPlus } from "lucide-react"

const artists = [
  {
    id: 1,
    name: "Luna Wave",
    genre: "Electronic",
    followers: "2.5M",
    image: "/female-dj-artist-portrait-neon.jpg",
  },
  {
    id: 2,
    name: "DJ Nexus",
    genre: "EDM",
    followers: "3.8M",
    image: "/male-dj-artist-portrait-blue-lights.jpg",
  },
  {
    id: 3,
    name: "Synthwave",
    genre: "Synthwave",
    followers: "1.9M",
    image: "/synthwave-artist-portrait-retro.jpg",
  },
  {
    id: 4,
    name: "Cyber Soul",
    genre: "Future Bass",
    followers: "2.2M",
    image: "/artist-portrait-futuristic-purple.jpg",
  },
  {
    id: 5,
    name: "Beat Master",
    genre: "Hip Hop",
    followers: "4.1M",
    image: "/hip-hop-artist-portrait-urban.jpg",
  },
  {
    id: 6,
    name: "Cosmic Vibes",
    genre: "Ambient",
    followers: "1.5M",
    image: "/ambient-artist-portrait-space-theme.jpg",
  },
]

export function DiscoverArtists() {
  return (
    <section id="artists" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Discover Artists
          </h2>
          <p className="text-muted-foreground text-lg">Follow your favorite creators</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {artists.map((artist) => (
            <Card
              key={artist.id}
              className="group relative overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300 hover:scale-105"
            >
              <div className="p-6 text-center">
                <div className="relative mb-4 mx-auto w-32 h-32">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />
                  <img
                    src={artist.image || "/placeholder.svg"}
                    alt={artist.name}
                    className="relative w-full h-full rounded-full object-cover border-2 border-border group-hover:border-primary transition-colors duration-300"
                  />
                </div>

                <h3 className="font-semibold text-lg mb-1 text-foreground">{artist.name}</h3>
                <p className="text-muted-foreground text-sm mb-2">{artist.genre}</p>
                <p className="text-xs text-muted-foreground mb-4">{artist.followers} followers</p>

                <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Follow
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
