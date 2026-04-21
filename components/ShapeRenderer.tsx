'use client'

import { motion } from 'framer-motion'

interface ShapeProps {
  color: string
  accentColor: string
  animated?: boolean
  size?: number
}

export function KubusShape({ color, accentColor, animated = true, size = 120 }: ShapeProps) {
  const s = size
  const half = s / 2
  const depth = s * 0.35
  const top = s * 0.15

  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
      <defs>
        <linearGradient id={`kg-${color.slice(1)}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.9" />
          <stop offset="100%" stopColor={color} stopOpacity="0.7" />
        </linearGradient>
        <filter id={`glow-${color.slice(1)}`}>
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <motion.g
        animate={animated ? { rotateY: [0, 10, 0, -10, 0] } : {}}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: `${half}px ${half}px` }}
      >
        <motion.polygon
          points={`${half - s * 0.25},${top + depth} ${half + s * 0.25},${top + depth} ${half + s * 0.25},${s - top - depth * 0.2} ${half - s * 0.25},${s - top - depth * 0.2}`}
          fill={`url(#kg-${color.slice(1)})`}
          stroke={accentColor}
          strokeWidth="1.5"
          opacity="0.85"
        />
        <motion.polygon
          points={`${half - s * 0.25},${top + depth} ${half},${top} ${half + s * 0.5},${top + depth} ${half + s * 0.25},${top + depth}`}
          fill={color}
          stroke={accentColor}
          strokeWidth="1.5"
          opacity="0.95"
        />
        <motion.polygon
          points={`${half + s * 0.25},${top + depth} ${half + s * 0.5},${top + depth} ${half + s * 0.5},${s - top - depth * 0.2 + depth * 0.5} ${half + s * 0.25},${s - top - depth * 0.2}`}
          fill={color}
          stroke={accentColor}
          strokeWidth="1.5"
          opacity="0.6"
        />
        <motion.line
          x1={half - s * 0.25} y1={top + depth}
          x2={half + s * 0.25} y2={top + depth}
          stroke={accentColor} strokeWidth="1" strokeDasharray="3 2" opacity="0.4"
        />
        <motion.line
          x1={half - s * 0.25} y1={top + depth}
          x2={half} y2={top}
          stroke={accentColor} strokeWidth="1" strokeDasharray="3 2" opacity="0.4"
        />
        <motion.line
          x1={half - s * 0.25} y1={top + depth}
          x2={half - s * 0.25} y2={s - top - depth * 0.2}
          stroke={accentColor} strokeWidth="1" strokeDasharray="3 2" opacity="0.4"
        />
        {animated && (
          <motion.circle
            cx={half} cy={top}
            r="3"
            fill={accentColor}
            animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            filter={`url(#glow-${color.slice(1)})`}
          />
        )}
      </motion.g>
    </svg>
  )
}

export function BalokShape({ color, accentColor, animated = true, size = 120 }: ShapeProps) {
  const s = size
  const half = s / 2

  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
      <defs>
        <linearGradient id={`bal-${color.slice(1)}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.9" />
          <stop offset="100%" stopColor={color} stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <motion.g
        animate={animated ? { y: [0, -4, 0] } : {}}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <polygon points={`${s * 0.1},${s * 0.45} ${s * 0.65},${s * 0.45} ${s * 0.65},${s * 0.82} ${s * 0.1},${s * 0.82}`}
          fill={`url(#bal-${color.slice(1)})`} stroke={accentColor} strokeWidth="1.5" opacity="0.9" />
        <polygon points={`${s * 0.65},${s * 0.45} ${s * 0.9},${s * 0.22} ${s * 0.9},${s * 0.6} ${s * 0.65},${s * 0.82}`}
          fill={color} stroke={accentColor} strokeWidth="1.5" opacity="0.65" />
        <polygon points={`${s * 0.1},${s * 0.45} ${s * 0.35},${s * 0.22} ${s * 0.9},${s * 0.22} ${s * 0.65},${s * 0.45}`}
          fill={accentColor} stroke={accentColor} strokeWidth="1.5" opacity="0.8" />
        <line x1={s * 0.1} y1={s * 0.45} x2={s * 0.35} y2={s * 0.22} stroke={accentColor} strokeWidth="1" strokeDasharray="3 2" opacity="0.3" />
      </motion.g>
    </svg>
  )
}

export function BolaShape({ color, accentColor, animated = true, size = 120 }: ShapeProps) {
  const s = size
  const cx = s / 2, cy = s / 2, r = s * 0.38

  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
      <defs>
        <radialGradient id={`bola-${color.slice(1)}`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="1" />
          <stop offset="60%" stopColor={color} stopOpacity="0.85" />
          <stop offset="100%" stopColor={color} stopOpacity="0.4" />
        </radialGradient>
        <filter id={`glow-b-${color.slice(1)}`}>
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <motion.g
        animate={animated ? { scale: [1, 1.04, 1] } : {}}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      >
        <circle cx={cx} cy={cy} r={r + 6} fill={color} opacity="0.15" filter={`url(#glow-b-${color.slice(1)})`} />
        <circle cx={cx} cy={cy} r={r} fill={`url(#bola-${color.slice(1)})`} stroke={accentColor} strokeWidth="1.5" />
        <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.25} fill="none" stroke={accentColor} strokeWidth="1" strokeDasharray="4 3" opacity="0.5" />
        <ellipse cx={cx} cy={cy} rx={r * 0.25} ry={r} fill="none" stroke={accentColor} strokeWidth="1" strokeDasharray="4 3" opacity="0.5" />
        <circle cx={cx - r * 0.3} cy={cy - r * 0.3} r={r * 0.12} fill="white" opacity="0.35" />
      </motion.g>
    </svg>
  )
}

export function TabungShape({ color, accentColor, animated = true, size = 120 }: ShapeProps) {
  const s = size
  const cx = s / 2, rx = s * 0.32, ry = rx * 0.28
  const top = s * 0.18, bot = s * 0.82

  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
      <defs>
        <linearGradient id={`tab-${color.slice(1)}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={color} stopOpacity="0.5" />
          <stop offset="50%" stopColor={accentColor} stopOpacity="0.9" />
          <stop offset="100%" stopColor={color} stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <motion.g
        animate={animated ? { rotateX: [0, 5, 0, -5, 0] } : {}}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: `${cx}px ${(top + bot) / 2}px` }}
      >
        <rect x={cx - rx} y={top} width={rx * 2} height={bot - top} fill={`url(#tab-${color.slice(1)})`} />
        <ellipse cx={cx} cy={bot} rx={rx} ry={ry} fill={color} stroke={accentColor} strokeWidth="1.5" opacity="0.85" />
        <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill={accentColor} stroke={accentColor} strokeWidth="1.5" opacity="0.95" />
        <line x1={cx - rx} y1={top} x2={cx - rx} y2={bot} stroke={accentColor} strokeWidth="1.5" />
        <line x1={cx + rx} y1={top} x2={cx + rx} y2={bot} stroke={accentColor} strokeWidth="1.5" />
      </motion.g>
    </svg>
  )
}

export function KerucutShape({ color, accentColor, animated = true, size = 120 }: ShapeProps) {
  const s = size
  const cx = s / 2, rx = s * 0.35, ry = rx * 0.28
  const tipY = s * 0.1, botY = s * 0.85

  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
      <defs>
        <linearGradient id={`ker-${color.slice(1)}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.9" />
          <stop offset="100%" stopColor={color} stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <motion.g
        animate={animated ? { y: [0, -5, 0] } : {}}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d={`M ${cx} ${tipY} L ${cx - rx} ${botY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${botY} Z`}
          fill={`url(#ker-${color.slice(1)})`} stroke={accentColor} strokeWidth="1.5" />
        <ellipse cx={cx} cy={botY} rx={rx} ry={ry} fill={color} stroke={accentColor} strokeWidth="1.5" opacity="0.8" />
        <line x1={cx} y1={tipY} x2={cx} y2={botY - ry} stroke={accentColor} strokeWidth="1" strokeDasharray="3 2" opacity="0.4" />
        <motion.circle cx={cx} cy={tipY} r="3" fill={accentColor}
          animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} />
      </motion.g>
    </svg>
  )
}

export function LimasSegiempatShape({ color, accentColor, animated = true, size = 120 }: ShapeProps) {
  const s = size
  const half = s / 2
  const tipY = s * 0.1

  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
      <defs>
        <linearGradient id={`ls-${color.slice(1)}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.9" />
          <stop offset="100%" stopColor={color} stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <motion.g
        animate={animated ? { rotateY: [0, 15, 0, -15, 0] } : {}}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: `${half}px ${half}px` }}
      >
        <polygon points={`${s * 0.15},${s * 0.65} ${half},${s * 0.8} ${s * 0.85},${s * 0.65} ${s * 0.65},${s * 0.5}`}
          fill={color} stroke={accentColor} strokeWidth="1.5" opacity="0.7" />
        <polygon points={`${half},${tipY} ${s * 0.15},${s * 0.65} ${s * 0.35},${s * 0.5}`}
          fill={`url(#ls-${color.slice(1)})`} stroke={accentColor} strokeWidth="1.5" opacity="0.9" />
        <polygon points={`${half},${tipY} ${s * 0.35},${s * 0.5} ${s * 0.65},${s * 0.5}`}
          fill={accentColor} stroke={accentColor} strokeWidth="1.5" opacity="0.85" />
        <polygon points={`${half},${tipY} ${s * 0.65},${s * 0.5} ${s * 0.85},${s * 0.65}`}
          fill={color} stroke={accentColor} strokeWidth="1.5" opacity="0.6" />
        <line x1={s * 0.35} y1={s * 0.5} x2={s * 0.15} y2={s * 0.65} stroke={accentColor} strokeWidth="1" strokeDasharray="3 2" opacity="0.3" />
        <line x1={s * 0.35} y1={s * 0.5} x2={half} y2={s * 0.8} stroke={accentColor} strokeWidth="1" strokeDasharray="3 2" opacity="0.3" />
      </motion.g>
    </svg>
  )
}

export function PrismaSegitigaShape({ color, accentColor, animated = true, size = 120 }: ShapeProps) {
  const s = size

  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
      <defs>
        <linearGradient id={`pst-${color.slice(1)}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.9" />
          <stop offset="100%" stopColor={color} stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <motion.g
        animate={animated ? { x: [0, 3, 0, -3, 0] } : {}}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <polygon points={`${s * 0.15},${s * 0.75} ${s * 0.65},${s * 0.75} ${s * 0.4},${s * 0.25}`}
          fill={`url(#pst-${color.slice(1)})`} stroke={accentColor} strokeWidth="1.5" opacity="0.9" />
        <polygon points={`${s * 0.65},${s * 0.75} ${s * 0.9},${s * 0.5} ${s * 0.65},${s * 0.05} ${s * 0.4},${s * 0.25}`}
          fill={color} stroke={accentColor} strokeWidth="1.5" opacity="0.7" />
        <polygon points={`${s * 0.15},${s * 0.75} ${s * 0.65},${s * 0.75} ${s * 0.9},${s * 0.5} ${s * 0.4},${s * 0.5}`}
          fill={color} stroke={accentColor} strokeWidth="1.5" opacity="0.5" />
        <line x1={s * 0.4} y1={s * 0.25} x2={s * 0.4} y2={s * 0.5} stroke={accentColor} strokeWidth="1" strokeDasharray="3 2" opacity="0.3" />
        <line x1={s * 0.15} y1={s * 0.75} x2={s * 0.4} y2={s * 0.5} stroke={accentColor} strokeWidth="1" strokeDasharray="3 2" opacity="0.3" />
      </motion.g>
    </svg>
  )
}

export function LimasSegitigaShape({ color, accentColor, animated = true, size = 120 }: ShapeProps) {
  const s = size
  const half = s / 2

  return (
    <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`}>
      <defs>
        <linearGradient id={`lst-${color.slice(1)}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.9" />
          <stop offset="100%" stopColor={color} stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <motion.g
        animate={animated ? { rotateZ: [0, 5, 0, -5, 0] } : {}}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: `${half}px ${half}px` }}
      >
        <polygon points={`${half},${s * 0.1} ${s * 0.1},${s * 0.75} ${half},${s * 0.88}`}
          fill={`url(#lst-${color.slice(1)})`} stroke={accentColor} strokeWidth="1.5" opacity="0.9" />
        <polygon points={`${half},${s * 0.1} ${half},${s * 0.88} ${s * 0.9},${s * 0.75}`}
          fill={color} stroke={accentColor} strokeWidth="1.5" opacity="0.7" />
        <polygon points={`${half},${s * 0.1} ${s * 0.1},${s * 0.75} ${s * 0.9},${s * 0.75}`}
          fill={accentColor} stroke={accentColor} strokeWidth="1.5" opacity="0.5" />
        <polygon points={`${s * 0.1},${s * 0.75} ${half},${s * 0.88} ${s * 0.9},${s * 0.75}`}
          fill={color} stroke={accentColor} strokeWidth="1.5" opacity="0.4" />
      </motion.g>
    </svg>
  )
}
