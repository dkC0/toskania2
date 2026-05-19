import React, { Suspense, lazy } from 'react'
import { Navigation } from '@/components/sections/Navigation'
import { Hero } from '@/components/sections/Hero'
import { Cursor } from '@/components/ui/Cursor'
import { ScrollProgress } from '@/components/ui/ScrollProgress'

const About = lazy(() => import('@/components/sections/About').then((m) => ({ default: m.About })))
const Menu = lazy(() => import('@/components/sections/Menu').then((m) => ({ default: m.Menu })))
const Gallery = lazy(() => import('@/components/sections/Gallery').then((m) => ({ default: m.Gallery })))
const Testimonials = lazy(() => import('@/components/sections/Testimonials').then((m) => ({ default: m.Testimonials })))
const Contact = lazy(() => import('@/components/sections/Contact').then((m) => ({ default: m.Contact })))
const Footer = lazy(() => import('@/components/sections/Footer').then((m) => ({ default: m.Footer })))

function SectionFallback() {
  return <div className="h-[200px] bg-surf" aria-hidden="true" />
}

function App() {
  return (
    <>
      <ScrollProgress />
      <Cursor />
      <Navigation />

      <main>
        <Hero />

        <Suspense fallback={<SectionFallback />}>
          <About />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Menu />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Gallery />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Testimonials />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={<SectionFallback />}>
        <Footer />
      </Suspense>
    </>
  )
}

export default App
