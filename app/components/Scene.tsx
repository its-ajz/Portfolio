'use client'

import { useRef, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { ACESFilmicToneMapping } from 'three'
import * as THREE from 'three'
import { useIsMobile } from '../hooks/useIsMobile'
import OceanParticles from './OceanParticles'
import ScrollManager from './ScrollManager'
import ProjectNodes from './ProjectNodes'
import { Environment } from '@react-three/drei'

export default function Scene({
  started,
  onReady,
  onJellyIn,
}: {
  started: boolean
  onReady?: () => void
  onJellyIn?: () => void
}) {
  const jellyfishPos = useRef(new THREE.Vector3(0, 0, 0))
  const isMobile     = useIsMobile()
  // The render loop otherwise runs at "always" forever, full quality, even
  // in a backgrounded/hidden tab — nothing was gating it on visibility.
  // frameloop="never" fully stops R3F's rAF loop while hidden; switching
  // back to "always" on return picks up exactly where the continuous
  // ambient animations (pulse, particles, tentacles) left off, no state
  // to reconcile.
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const handler = () => setVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', handler)
    return () => document.removeEventListener('visibilitychange', handler)
  }, [])

  return (
    <Canvas
      style={{ width: '100vw', height: '100vh' }}
      camera={{ position: [0, 3, 14], fov: 60 }}
      dpr={isMobile ? 0.8 : [1, 2]}
      gl={{ antialias: true }}
      frameloop={visible ? 'always' : 'never'}
      onCreated={({ gl }) => {
        gl.toneMapping = ACESFilmicToneMapping
        gl.toneMappingExposure = 0.9
        onReady?.()
      }}
    >
      <color attach="background" args={['#020818']} />
      <fog attach="fog" args={['#020818', 20, 90]} />
      <ambientLight intensity={0.2} />
      <Environment files="/hdr/dikhololo_night_1k.hdr" />

      <OceanParticles />

      <ScrollManager jellyfishPos={jellyfishPos} started={started} onJellyIn={onJellyIn} />
      <ProjectNodes jellyfishPos={jellyfishPos} />

      {!isMobile && (
        <EffectComposer>
          <Bloom intensity={0.9} luminanceThreshold={0.35} luminanceSmoothing={0.85} mipmapBlur />
          <Vignette offset={0.3} darkness={0.6} blendFunction={BlendFunction.NORMAL} />
          <ChromaticAberration offset={[0.0006, 0.0006]} blendFunction={BlendFunction.NORMAL} />
        </EffectComposer>
      )}
    </Canvas>
  )
}