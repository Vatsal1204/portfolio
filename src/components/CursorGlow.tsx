import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)
  const frame = useRef<number | null>(null)

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none)').matches
    if (isTouch) return

    const handleMove = (e: MouseEvent) => {
      if (frame.current) cancelAnimationFrame(frame.current)
      frame.current = requestAnimationFrame(() => {
        ref.current?.style.setProperty('--gx', `${e.clientX}px`)
        ref.current?.style.setProperty('--gy', `${e.clientY}px`)
      })
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden md:block"
      style={
        {
          '--gx': '50%',
          '--gy': '30%',
          background:
            'radial-gradient(520px circle at var(--gx) var(--gy), rgba(201,162,75,0.06), rgba(155,111,201,0.045) 45%, transparent 75%)',
        } as React.CSSProperties
      }
    />
  )
}
