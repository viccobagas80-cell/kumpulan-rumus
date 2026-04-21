'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import dynamic from 'next/dynamic'
import { shapes } from '@/lib/shapes'
import FormulaCard from '@/components/FormulaCard'
import FilterBar from '@/components/FilterBar'

const ParticleField = dynamic(() => import('@/components/ParticleField'), { ssr: false })

const FILTER_MAP: Record<string, string[]> = {
  all: shapes.map(s => s.name),
  beraturan: ['kubus', 'balok'],
  lengkung: ['bola', 'tabung', 'kerucut'],
  limas: ['limas-segiempat', 'limas-segitiga'],
  prisma: ['prisma-segitiga', 'balok'],
}

const STATS = [
  { value: '8', label: 'Bangun Ruang' },
  { value: '28+', label: 'Rumus Lengkap' },
  { value: '∞', label: 'Kalkulasi' },
]

export default function HomePage() {
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered = useMemo(() => {
    const filterNames = FILTER_MAP[activeFilter] || shapes.map(s => s.name)
    return shapes.filter(s =>
      filterNames.includes(s.name) &&
      (search === '' || s.label.toLowerCase().includes(search.toLowerCase()) ||
        s.description.toLowerCase().includes(search.toLowerCase()))
    )
  }, [search, activeFilter])

  return (
    <div className="page">
      <ParticleField />

      <div className="noise-overlay" />

      <header className="hero">
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <span className="badge-dot" />
          Matematika Interaktif
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          Rumus
          <br />
          <span className="title-accent">Bangun Ruang</span>
        </motion.h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          Jelajahi geometri 3D dengan visualisasi interaktif,
          <br className="desktop-only" />
          animasi real-time, dan kalkulator terintegrasi
        </motion.p>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              className="stat"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
            >
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </motion.div>
          ))}
        </motion.div>

        <div className="hero-scroll-hint">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <svg width="20" height="30" viewBox="0 0 20 30" fill="none">
              <rect x="1" y="1" width="18" height="28" rx="9" stroke="#7878a0" strokeWidth="1.5" />
              <motion.rect
                x="9" y="6" width="2" height="6" rx="1" fill="#7878a0"
                animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </svg>
          </motion.div>
          <span>Scroll untuk menjelajahi</span>
        </div>
      </header>

      <main className="main-content">
        <FilterBar
          search={search}
          onSearch={setSearch}
          activeFilter={activeFilter}
          onFilter={setActiveFilter}
          count={filtered.length}
        />

        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              className="empty-state"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
            >
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                <circle cx="30" cy="30" r="28" stroke="#2a2a3f" strokeWidth="2" />
                <path d="M20 30 Q30 20 40 30 Q30 40 20 30" stroke="#6c63ff" strokeWidth="2" fill="none" />
                <circle cx="30" cy="30" r="3" fill="#6c63ff" />
              </svg>
              <p>Tidak ada bangun ruang yang cocok dengan pencarian</p>
              <button onClick={() => { setSearch(''); setActiveFilter('all') }}>Reset filter</button>
            </motion.div>
          ) : (
            <motion.div
              key={activeFilter + search}
              className="cards-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filtered.map((shape, i) => (
                <FormulaCard key={shape.name} shape={shape} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="brand-dot" />
            Bangun Ruang
          </div>
          <p className="footer-note">
            Rumus geometri 3D lengkap dengan kalkulator interaktif
          </p>
          <div className="footer-formulas">
            {['V = s³', 'L = 4πr²', 'V = ⅓πr²t', 'V = πr²t'].map((f) => (
              <span key={f} className="footer-formula">{f}</span>
            ))}
          </div>
        </div>
      </footer>

      <style jsx global>{`
        .page {
          position: relative;
          min-height: 100vh;
        }
        .noise-overlay {
          position: fixed;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 1;
          opacity: 0.5;
        }
        .hero {
          position: relative;
          z-index: 2;
          text-align: center;
          padding: clamp(60px, 10vw, 120px) 20px clamp(40px, 6vw, 80px);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }
        .hero-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(108,99,255,0.1);
          border: 1px solid rgba(108,99,255,0.25);
          border-radius: 20px;
          padding: 6px 16px;
          font-family: var(--font-mono);
          font-size: 11px;
          color: #9d97ff;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #6c63ff;
          box-shadow: 0 0 8px #6c63ff;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .hero-title {
          font-family: var(--font-display);
          font-size: clamp(48px, 9vw, 100px);
          font-weight: 800;
          color: #fff;
          line-height: 0.95;
          letter-spacing: -0.04em;
        }
        .title-accent {
          background: linear-gradient(135deg, #6c63ff 0%, #ff6584 50%, #43e97b 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: inline-block;
        }
        .hero-sub {
          font-size: clamp(14px, 2vw, 17px);
          color: #7878a0;
          line-height: 1.7;
          max-width: 480px;
        }
        .desktop-only {
          display: none;
        }
        @media (min-width: 600px) {
          .desktop-only { display: block; }
        }
        .hero-stats {
          display: flex;
          gap: clamp(20px, 4vw, 48px);
          margin-top: 8px;
        }
        .stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }
        .stat-value {
          font-family: var(--font-mono);
          font-size: clamp(22px, 4vw, 36px);
          font-weight: 700;
          color: #fff;
          background: linear-gradient(135deg, #6c63ff, #9d97ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .stat-label {
          font-size: 11px;
          color: #7878a0;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-family: var(--font-mono);
        }
        .hero-scroll-hint {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          margin-top: 12px;
        }
        .hero-scroll-hint span {
          font-size: 11px;
          color: #7878a0;
          font-family: var(--font-mono);
          letter-spacing: 0.1em;
        }
        .main-content {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 clamp(16px, 4vw, 40px) 80px;
        }
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(100%, 380px), 1fr));
          gap: 20px;
        }
        .empty-state {
          text-align: center;
          padding: 80px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }
        .empty-state p {
          color: #7878a0;
          font-size: 15px;
        }
        .empty-state button {
          background: #6c63ff;
          border: none;
          border-radius: 10px;
          padding: 10px 24px;
          color: #fff;
          font-family: var(--font-display);
          font-weight: 600;
          cursor: pointer;
          font-size: 13px;
          transition: filter 0.2s;
        }
        .empty-state button:hover {
          filter: brightness(1.2);
        }
        .footer {
          position: relative;
          z-index: 2;
          border-top: 1px solid rgba(255,255,255,0.05);
          padding: 40px 20px;
        }
        .footer-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          text-align: center;
        }
        .footer-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 16px;
          color: #fff;
        }
        .brand-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6c63ff, #ff6584);
        }
        .footer-note {
          font-size: 12px;
          color: #7878a0;
          font-family: var(--font-mono);
        }
        .footer-formulas {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
          margin-top: 4px;
        }
        .footer-formula {
          font-family: var(--font-mono);
          font-size: 11px;
          color: #6c63ff;
          background: rgba(108,99,255,0.08);
          border: 1px solid rgba(108,99,255,0.15);
          border-radius: 6px;
          padding: 3px 10px;
          opacity: 0.7;
        }
      `}</style>
    </div>
  )
}
