import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { Route } from '../components/Route'
import { Moments } from '../components/Moments'
import { Cta } from '../components/Cta'
import { Footer } from '../components/Footer'
import { usePageMeta } from '../lib/usePageMeta'

export default function Home() {
  usePageMeta(null)
  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <main>
        <Hero />
        <Route />
        <Moments />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
