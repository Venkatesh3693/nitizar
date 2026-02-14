import { useEffect, useMemo, useRef, useState } from 'react'

function rand(min, max) {
  return Math.random() * (max - min) + min
}

export default function CursorBurst({
  enabled = true,
  iconSrc = '/images/gender%20icon.svg',
}) {
  const [bursts, setBursts] = useState([])
  const nextId = useRef(1)
  const lastSpawnAt = useRef(0)
  const mounted = useRef(false)
  const MAX_TRAIL = 20

  const styleText = useMemo(
    () =>
      `@keyframes nitizarBurst{0%{opacity:.55;transform:translate(0,0) scale(.95) rotate(0deg)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(1.05) rotate(var(--rot))}}
      .nitizar-burst{display:block;will-change:transform,opacity;animation:nitizarBurst 420ms linear both}`,
    [],
  )

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])

  useEffect(() => {
    if (!enabled) return

    function onMove(e) {
      const now = performance.now()
      if (now - lastSpawnAt.current < 120) return
      lastSpawnAt.current = now

      const distance = rand(6, 14)
      const angle = rand(0, Math.PI * 2)
      const dx = Math.cos(angle) * distance
      const dy = Math.sin(angle) * distance

      const created = {
        id: nextId.current++,
        x: e.clientX,
        y: e.clientY,
        dx,
        dy,
        rot: `${rand(-10, 10)}deg`,
        size: rand(10, 13),
      }

      setBursts((prev) => [...prev, created].slice(-MAX_TRAIL))

      window.setTimeout(() => {
        if (!mounted.current) return
        setBursts((prev) => prev.filter((p) => p.id !== created.id))
      }, 460)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [enabled])

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <style>{styleText}</style>
      {bursts.map((p) => (
        <span
          key={p.id}
          className="absolute"
          style={{
            left: p.x,
            top: p.y,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <img
            src={iconSrc}
            alt=""
            className="nitizar-burst"
            style={{
              width: p.size,
              height: p.size,
              '--dx': `${p.dx}px`,
              '--dy': `${p.dy}px`,
              '--rot': p.rot,
            }}
            draggable={false}
          />
        </span>
      ))}
    </div>
  )
}
