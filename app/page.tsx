import Header from '@/components/Header'
import Hero from '@/components/Hero'
import GoldParticles from '@/components/GoldParticles'

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <GoldParticles />
      <Header />
      <Hero />
    </main>
  )
}
