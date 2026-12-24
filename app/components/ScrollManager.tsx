'use client'

import { useRef, useEffect, type MutableRefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import Jellyfish from './Jellyfish'

const PATH = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0,  3,  14),
  new THREE.Vector3(1,  2,   6),
  new THREE.Vector3(20, 2, -18),
  new THREE.Vector3(-14, 0, -26),
  new THREE.Vector3(14, 4, -44),
  new THREE.Vector3(-14, 2, -42),
  new THREE.Vector3(4, -2, -58),
  new THREE.Vector3(0,  0, -72),
], false, 'catmullrom', 0.5)

const POP_SECONDS = 0.7

// Where the jellyfish pops in, as an offset from the camera: big, and right of
// the About card. It's relative to the camera so scrolling doesn't fly straight
// through it. Blends onto the path over the first HOME_BLEND of the scroll.
const HOME_WIDE   = new THREE.Vector3(1.9, -0.05, -4.8)
const HOME_NARROW = new THREE.Vector3(-0.6, 0.75, -7.5)
const HOME_BLEND  = 0.14

// Overshoots past 1 and settles back, which is what makes it read as a "pop"
function easeOutBack(p: number) {
  const c = 1.70158
  return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2)
}

export default function ScrollManager({
  jellyfishPos,
  started,
  onJellyIn,
}: {
  jellyfishPos: MutableRefObject<THREE.Vector3>
  // True once the intro screen has finished fading out
  started: boolean
  // Fires once, when the pop-in finishes
  onJellyIn?: () => void
}) {
  const popRef      = useRef(0)
  const scrollRef   = useRef(0)
  const smoothRef   = useRef(0)
  const jellyRef    = useRef<THREE.Group>(null)
  const { camera, size }  = useThree()

  // Reused scratch vectors — nothing below allocates per frame. Every
  // PATH.getPoint() call passes a target instead of letting it allocate
  // internally (three.js defaults optionalTarget to `new Vector3()` when
  // omitted), and the velocity vector is computed via .copy().sub() into a
  // reused vector instead of .clone().sub(). Previously this ran 5
  // allocations every frame, forever, regardless of scroll activity —
  // confirmed via a 30s idle profile showing ~1.3 GC events/sec at rest.
  const camPos      = useRef(new THREE.Vector3())
  const camLook     = useRef(new THREE.Vector3())
  const jellyPos     = useRef(new THREE.Vector3())
  const homePos      = useRef(new THREE.Vector3())
  const nextJellyPos = useRef(new THREE.Vector3())
  const vel          = useRef(new THREE.Vector3())

  useEffect(() => {
    const handler = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollRef.current = max > 0 ? window.scrollY / max : 0
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useFrame((_, delta) => {
    smoothRef.current += (scrollRef.current - smoothRef.current) * 0.06

    const t  = Math.max(0, Math.min(0.999, smoothRef.current))
    const tL = Math.min(0.999, t + 0.035)
    const tJ = Math.min(0.999, t + 0.04)

    // Camera
    PATH.getPoint(t, camPos.current)
    PATH.getPoint(tL, camLook.current)
    camera.position.lerp(camPos.current, 0.08)
    camera.lookAt(camLook.current)

    // Jellyfish
    PATH.getPoint(tJ, jellyPos.current)
    if (t < HOME_BLEND) {
      const home = size.width > size.height ? HOME_WIDE : HOME_NARROW
      homePos.current.copy(camPos.current).add(home)
      jellyPos.current.lerp(homePos.current, 1 - THREE.MathUtils.smoothstep(t, 0, HOME_BLEND))
    }
    jellyfishPos.current.copy(jellyPos.current)

    if (jellyRef.current) {
      if (popRef.current < 1) {
        // Sit exactly on the path until the pop is done (no drifting in)
        jellyRef.current.position.copy(jellyPos.current)
        if (started) {
          // Clamped so a slow first frame can't skip the animation
          popRef.current = Math.min(1, popRef.current + Math.min(delta, 1 / 30) / POP_SECONDS)
          jellyRef.current.scale.setScalar(Math.max(0.0001, easeOutBack(popRef.current)))
          if (popRef.current === 1) onJellyIn?.()
        }
      } else {
        jellyRef.current.position.lerp(jellyPos.current, 0.1)
      }
      PATH.getPoint(Math.min(0.999, tJ + 0.008), nextJellyPos.current)
      vel.current.copy(nextJellyPos.current).sub(jellyPos.current)
      const speed = vel.current.length()
      const targetX = speed > 0.0005 ? (vel.current.z / speed) * 0.28 : 0
      const targetZ = speed > 0.0005 ? -(vel.current.x / speed) * 0.28 : 0
      jellyRef.current.rotation.x = THREE.MathUtils.lerp(jellyRef.current.rotation.x, targetX, 0.04)
      jellyRef.current.rotation.z = THREE.MathUtils.lerp(jellyRef.current.rotation.z, targetZ, 0.04)
    }
  })

  return (
    <group ref={jellyRef} scale={0.0001}>
      <Jellyfish />
    </group>
  )
}
