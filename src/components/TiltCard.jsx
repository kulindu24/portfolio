import { useRef } from 'react'

export default function TiltCard({ children, className = '', max = 8, glare = true }) {
  const ref = useRef(null)
  const glareRef = useRef(null)

  function handleMove(e) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const rotateY = (x - 0.5) * max * 2
    const rotateX = (0.5 - y) * max * 2
    el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`
    if (glare && glareRef.current) {
      glareRef.current.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.12), transparent 60%)`
    }
  }

  function handleLeave() {
    const el = ref.current
    if (!el) return
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)'
    if (glare && glareRef.current) {
      glareRef.current.style.background = 'transparent'
    }
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`${className} relative [transition:transform_0.2s_ease-out] [transform-style:preserve-3d] will-change-transform`}
    >
      {glare && (
        <div
          ref={glareRef}
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      )}
      {children}
    </div>
  )
}
