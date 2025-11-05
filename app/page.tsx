"use client"

import { Suspense, useEffect, useState } from "react"
import dynamic from "next/dynamic"
import { Hero } from "@/components/sections/hero"
import { Countdown } from "@/components/sections/countdown"
import { Narrative } from "@/components/sections/narrative"
import { Gallery } from "@/components/sections/gallery"
import { Messages } from "@/components/sections/messages"
import { Details } from "@/components/sections/details"
import { Entourage } from "@/components/sections/entourage"
import { PrincipalSponsors } from "@/components/sections/principal-sponsors"
import { BookOfGuests } from "@/components/sections/book-of-guests"
import { Registry } from "@/components/sections/registry"
import { FAQ } from "@/components/sections/faq"
import { SnapShare } from "@/components/sections/snap-share"
import { Footer } from "@/components/sections/footer"
const BackgroundMusic = dynamic(() => import("@/components/background-music"), { ssr: false, loading: () => null })

const Silk = dynamic(() => import("@/components/silk"), { ssr: false })
const GuestList = dynamic(() => import("@/components/sections/guest-list").then(mod => ({ default: mod.GuestList })), { ssr: false })

export default function Home() {
  const [enableSilk, setEnableSilk] = useState(true)

  useEffect(() => {
    const allowByEnv = (process.env.NEXT_PUBLIC_ENABLE_SILK ?? 'true') !== 'false'
    const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isSmallScreen = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width: 767px)').matches
    setEnableSilk(allowByEnv && !prefersReduced && !isSmallScreen)
  }, [])
  return (
    <main className="relative">
      <BackgroundMusic />
      {/* Silk Background Animation (feature-flagged and disabled on small screens/reduced motion) */}
      {enableSilk && (
        <div className="fixed inset-0 z-0 pointer-events-none">
          <Suspense fallback={<div className="w-full h-full bg-gradient-to-b from-primary/10 to-secondary/5" />}> 
            <Silk speed={5} scale={1.1} color="#402921" noiseIntensity={0.8} rotation={0.3} />
          </Suspense>
        </div>
      )}

      {/* Content */}
      <div className="relative z-10">
        <Hero />
        <Countdown />
        <Narrative />
        <Gallery />
        <Messages />
        <Details />
        <Entourage />
        <PrincipalSponsors />
        <GuestList />
        <BookOfGuests />
        <Registry />
        <FAQ />
        <SnapShare />
        <Footer />
      </div>
    </main>
  )
}
