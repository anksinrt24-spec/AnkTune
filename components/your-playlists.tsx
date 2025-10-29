"use client"

import { Plus, Music, Clock } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const playlists = [
  {
    id: 1,
    name: "Chill Vibes",
    tracks: 42,
    duration: "2h 45m",
    image: "/chill-music-playlist-cover.jpg",
  },
  {
    id: 2,
    name: "Workout Mix",
    tracks: 38,
    duration: "2h 15m",
    image: "/workout-music-playlist-cover.jpg",
  },
  {
    id: 3,
    name: "Late Night",
    tracks: 55,
    duration: "3h 30m",
    image: "/late-night-music-playlist-cover.jpg",
  },
  {
    id: 4,
    name: "Party Hits",
    tracks: 67,
    duration: "4h 10m",
    image: "/party-music-playlist-cover.jpg",
  },
]

export function YourPlaylists() {
  return (
    <section id="playlists" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Your Playlists
            </h2>
            <p className="text-muted-foreground text-lg">Your personal music collections</p>
          </div>

          <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
            <Plus className="w-5 h-5 mr-2" />
            Create Playlist
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {playlists.map((playlist) => (
            <Card
              key={playlist.id}
              className="group relative overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 cursor-pointer"
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={playlist.image || "/placeholder.svg"}
                  alt={playlist.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60" />
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2 text-foreground">{playlist.name}</h3>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Music className="w-4 h-4" />
                    <span>{playlist.tracks} tracks</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{playlist.duration}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Add Song Section */}
        <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/30 p-8 text-center">
          <Music className="w-16 h-16 mx-auto mb-4 text-primary" />
          <h3 className="text-2xl font-bold mb-2 text-foreground">Add Your Favorite Songs</h3>
          <p className="text-muted-foreground mb-6">Build your perfect playlist with millions of tracks</p>
          <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
            <Plus className="w-5 h-5 mr-2" />
            Add Song
          </Button>
        </Card>
      </div>
    </section>
  )
}
