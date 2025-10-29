import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { TrendingTracks } from "@/components/trending-tracks"
import { DiscoverArtists } from "@/components/discover-artists"
import { YourPlaylists } from "@/components/your-playlists"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <TrendingTracks />
        <DiscoverArtists />
        <YourPlaylists />
      </main>
      <Footer />
    </div>
  )
}
