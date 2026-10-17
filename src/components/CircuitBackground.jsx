import { motion } from 'motion/react'

// Deterministic circuit traces entering from the edges, mirrored left/right
// (echoes the background of the brand mark).
const W = 1440
const H = 900

function buildTraces() {
  const traces = []

  // Horizontal traces from the left edge; mirrored for the right edge.
  const rows = [70, 135, 200, 270, 340, 560, 630, 700, 765, 830]
  rows.forEach((y, i) => {
    const dir = y < H / 2 ? 1 : -1 // bend toward the vertical centre
    const x1 = 80 + ((i * 53) % 160)
    const d = 28 + ((i * 17) % 40)
    const x2 = x1 + d + 110 + ((i * 37) % 150)
    const y2 = y + dir * d
    traces.push({ pts: [[0, y], [x1, y], [x1 + d, y2], [x2, y2]] })
    traces.push({ pts: [[W, y], [W - x1, y], [W - x1 - d, y2], [W - x2, y2]] })
  })

  // Vertical traces from top and bottom edges.
  const cols = [180, 330, 470, 970, 1110, 1260]
  cols.forEach((x, i) => {
    const y1 = 50 + ((i * 41) % 90)
    const d = 26 + ((i * 13) % 30)
    const dir = x < W / 2 ? 1 : -1
    traces.push({ pts: [[x, 0], [x, y1], [x + dir * d, y1 + d], [x + dir * d, y1 + d + 60]] })
    traces.push({ pts: [[x, H], [x, H - y1], [x + dir * d, H - y1 - d], [x + dir * d, H - y1 - d - 60]] })
  })

  return traces.map(({ pts }) => ({
    d: 'M' + pts.map((p) => p.join(' ')).join(' L'),
    end: pts[pts.length - 1],
  }))
}

const TRACES = buildTraces()

export default function CircuitBackground({ className = '' }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden
    >
      {TRACES.map((t, i) => (
        <g key={i}>
          <motion.path
            d={t.d}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 + (i % 12) * 0.05 }}
          />
          <motion.circle
            cx={t.end[0]}
            cy={t.end[1]}
            r="4"
            fill="currentColor"
            stroke="none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.5 + (i % 12) * 0.05 }}
          />
        </g>
      ))}
    </svg>
  )
}
