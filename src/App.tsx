import { useState } from 'react'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import {
  BeforeBeginScene,
  FinalSection,
  HeroSection,
  LoadingScreen,
  MemoryFilm,
} from '@/components/sections'

function App() {
  const [showLoading, setShowLoading] = useState(true)
  const [showBeforeBegin, setShowBeforeBegin] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)

  return (
    <SmoothScroll enabled={hasStarted}>
      <main className="min-h-dvh bg-background">
        <LoadingScreen
          visible={showLoading}
          onBegin={() => setShowLoading(false)}
          onExitComplete={() => setShowBeforeBegin(true)}
        />

        <BeforeBeginScene
          visible={showBeforeBegin}
          onComplete={() => {
            setShowBeforeBegin(false)
            setHasStarted(true)
          }}
        />

        {hasStarted && (
          <>
            <HeroSection isVisible={hasStarted} />
            <MemoryFilm />
            <FinalSection />
          </>
        )}
      </main>
    </SmoothScroll>
  )
}

export default App