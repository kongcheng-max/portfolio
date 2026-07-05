import { useMemo } from 'react'
import './LiquidEther.css'

/**
 * LiquidEther — Animated fluid background.
 * Renders morphing blobs with CSS blur blending for a liquid goo aesthetic.
 */

export default function LiquidEther({
  color = '#3b82f6',
  speed = 20,
  blobCount = 4,
  opacity = 0.35,
  className = '',
  style = {},
}) {
  const blobs = useMemo(() => {
    const arr = []
    for (let i = 0; i < blobCount; i++) {
      const hueShift = (i * 360) / blobCount
      const clr = shiftHue(color, hueShift)
      const cx = 20 + (i * (100 / (blobCount + 1))) + Math.sin(i * 2.3) * 12
      const cy = 35 + (i % 3) * 22 + Math.cos(i * 1.7) * 18
      const r = 16 + (i % 3) * 10 + Math.sin(i) * 6
      arr.push({ clr, cx, cy, r })
    }
    return arr
  }, [color, blobCount])

  const animS = speed * 1200 // ms per cycle

  return (
    <div
      className={`liquid-ether ${className}`}
      style={{ opacity, ...style }}
      aria-hidden="true"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="liquid-ether__svg"
      >
        {blobs.map((b, i) => (
          <circle
            key={i}
            cx={b.cx}
            cy={b.cy}
            r={b.r}
            fill={b.clr}
            className={`liquid-ether__blob liquid-ether__blob--${i}`}
            style={{
              animationDuration: `${animS}ms`,
              animationDelay: `${i * (animS / blobCount)}ms`,
            }}
          />
        ))}
      </svg>
    </div>
  )
}

// ---- helpers ----------------------------------------------------------------

function shiftHue(hex, deg) {
  const { h, s, l } = hexToHSL(hex)
  return `hsl(${(h + deg) % 360}, ${s}%, ${l}%)`
}

function hexToHSL(hex) {
  const h = hex.replace('#', '')
  let r, g, b
  if (h.length === 3) {
    r = parseInt(h[0] + h[0], 16) / 255
    g = parseInt(h[1] + h[1], 16) / 255
    b = parseInt(h[2] + h[2], 16) / 255
  } else {
    r = parseInt(h.substring(0, 2), 16) / 255
    g = parseInt(h.substring(2, 4), 16) / 255
    b = parseInt(h.substring(4, 6), 16) / 255
  }
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  const l = (max + min) / 2
  if (max === min) return { h: 0, s: 0, l: Math.round(l * 100) }
  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  let hue
  switch (max) {
    case r: hue = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
    case g: hue = ((b - r) / d + 2) / 6; break
    case b:
    default: hue = ((r - g) / d + 4) / 6; break
  }
  return { h: Math.round(hue * 360), s: Math.round(s * 100), l: Math.round(l * 100) }
}
