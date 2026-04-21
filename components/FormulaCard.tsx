'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Formula } from '@/lib/shapes'
import {
  KubusShape, BalokShape, BolaShape, TabungShape,
  KerucutShape, LimasSegiempatShape, PrismaSegitigaShape, LimasSegitigaShape
} from './ShapeRenderer'

const shapeComponents: Record<string, React.ComponentType<{ color: string; accentColor: string; animated?: boolean; size?: number }>> = {
  'kubus': KubusShape,
  'balok': BalokShape,
  'bola': BolaShape,
  'tabung': TabungShape,
  'kerucut': KerucutShape,
  'limas-segiempat': LimasSegiempatShape,
  'prisma-segitiga': PrismaSegitigaShape,
  'limas-segitiga': LimasSegitigaShape,
}

interface FormulaCardProps {
  shape: Formula
  index: number
}

export default function FormulaCard({ shape, index }: FormulaCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [activeFormula, setActiveFormula] = useState(0)
  const [inputValues, setInputValues] = useState<Record<string, string>>({})
  const [calcResult, setCalcResult] = useState<string | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  const ShapeComp = shapeComponents[shape.name]

  const handleCalc = () => {
    const vals = shape.variables.reduce<Record<string, number>>((acc, v) => {
      const n = parseFloat(inputValues[v.symbol] || '0')
      acc[v.symbol] = n
      return acc
    }, {})

    try {
      const formula = shape.formulas[activeFormula]
      const name = formula.name
      let result = ''

      const { p = 0, l = 0, t = 0, s: sv = 0, r = 0, a = 0, T = 0, ta = 0 } = vals as Record<string, number>
      const pi = Math.PI

      if (shape.name === 'kubus') {
        if (name === 'Volume') result = `${(sv ** 3).toFixed(4)}`
        else if (name === 'Luas Permukaan') result = `${(6 * sv ** 2).toFixed(4)}`
        else if (name === 'Diagonal Ruang') result = `${(sv * Math.sqrt(3)).toFixed(4)}`
        else if (name === 'Diagonal Bidang') result = `${(sv * Math.sqrt(2)).toFixed(4)}`
      } else if (shape.name === 'balok') {
        if (name === 'Volume') result = `${(p * l * t).toFixed(4)}`
        else if (name === 'Luas Permukaan') result = `${(2 * (p * l + p * t + l * t)).toFixed(4)}`
        else if (name === 'Diagonal Ruang') result = `${Math.sqrt(p ** 2 + l ** 2 + t ** 2).toFixed(4)}`
      } else if (shape.name === 'bola') {
        if (name === 'Volume') result = `${((4 / 3) * pi * r ** 3).toFixed(4)}`
        else if (name === 'Luas Permukaan') result = `${(4 * pi * r ** 2).toFixed(4)}`
        else if (name === 'Keliling Besar') result = `${(2 * pi * r).toFixed(4)}`
      } else if (shape.name === 'tabung') {
        if (name === 'Volume') result = `${(pi * r ** 2 * t).toFixed(4)}`
        else if (name === 'Luas Permukaan') result = `${(2 * pi * r * (r + t)).toFixed(4)}`
        else if (name === 'Luas Selimut') result = `${(2 * pi * r * t).toFixed(4)}`
        else if (name === 'Luas Alas/Tutup') result = `${(pi * r ** 2).toFixed(4)}`
      } else if (shape.name === 'kerucut') {
        const gp = Math.sqrt(r ** 2 + t ** 2)
        if (name === 'Volume') result = `${((1 / 3) * pi * r ** 2 * t).toFixed(4)}`
        else if (name === 'Luas Permukaan') result = `${(pi * r * (r + gp)).toFixed(4)}`
        else if (name === 'Luas Selimut') result = `${(pi * r * gp).toFixed(4)}`
        else if (name === 'Garis Pelukis') result = `${gp.toFixed(4)}`
      } else if (shape.name === 'limas-segiempat') {
        const ap = ta || Math.sqrt(t ** 2 + (sv / 2) ** 2)
        if (name === 'Volume') result = `${((1 / 3) * sv ** 2 * t).toFixed(4)}`
        else if (name === 'Luas Permukaan') result = `${(sv ** 2 + 2 * sv * ap).toFixed(4)}`
        else if (name === 'Luas Alas') result = `${(sv ** 2).toFixed(4)}`
        else if (name === 'Apotema') result = `${Math.sqrt(t ** 2 + (sv / 2) ** 2).toFixed(4)}`
      } else if (shape.name === 'prisma-segitiga') {
        if (name === 'Volume') result = `${(0.5 * a * t * T).toFixed(4)}`
        else if (name === 'Luas Alas') result = `${(0.5 * a * t).toFixed(4)}`
      } else if (shape.name === 'limas-segitiga') {
        if (name === 'Tetrahedron Reguler') result = `${((sv ** 3 * Math.sqrt(2)) / 12).toFixed(4)}`
        else if (name === 'Luas Tetrahedron') result = `${(sv ** 2 * Math.sqrt(3)).toFixed(4)}`
      }

      setCalcResult(result || '—')
    } catch {
      setCalcResult('Error')
    }
  }

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="formula-card"
      style={{ '--card-color': shape.color, '--card-accent': shape.accentColor } as React.CSSProperties}
      onClick={() => !expanded && setExpanded(true)}
    >
      <div className="card-glow" />

      <div className="card-header">
        <div className="shape-preview">
          <ShapeComp color={shape.color} accentColor={shape.accentColor} animated={true} size={90} />
        </div>
        <div className="card-title-group">
          <span className="card-index">0{index + 1}</span>
          <h2 className="card-title">{shape.label}</h2>
          <p className="card-desc">{shape.description}</p>
        </div>
        <motion.button
          className="expand-btn"
          onClick={(e) => { e.stopPropagation(); setExpanded(!expanded) }}
          animate={{ rotate: expanded ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          aria-label={expanded ? 'Tutup' : 'Buka'}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <line x1="10" y1="3" x2="10" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </motion.button>
      </div>

      <div className="formula-pills">
        {shape.formulas.map((f, i) => (
          <motion.span
            key={f.name}
            className={`pill ${activeFormula === i && expanded ? 'active' : ''}`}
            onClick={(e) => { e.stopPropagation(); setActiveFormula(i); if (!expanded) setExpanded(true) }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            {f.name}
          </motion.span>
        ))}
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            className="card-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: 'hidden' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="formula-display">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFormula}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="formula-text"
                >
                  <span className="formula-name-label">{shape.formulas[activeFormula].name}</span>
                  <span className="formula-value">{shape.formulas[activeFormula].formula}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="variables-section">
              <h4 className="section-label">Keterangan Variabel</h4>
              <div className="variables-grid">
                {shape.variables.map((v) => (
                  <div key={v.symbol} className="var-item">
                    <span className="var-symbol">{v.symbol}</span>
                    <span className="var-meaning">= {v.meaning}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="calculator-section">
              <h4 className="section-label">Kalkulator — {shape.formulas[activeFormula].name}</h4>
              <div className="calc-inputs">
                {shape.variables.filter(v => v.symbol !== 'π').map((v) => (
                  <div key={v.symbol} className="input-group">
                    <label className="input-label">{v.symbol}</label>
                    <input
                      type="number"
                      className="calc-input"
                      placeholder={`nilai ${v.meaning}`}
                      value={inputValues[v.symbol] || ''}
                      onChange={(e) => setInputValues(prev => ({ ...prev, [v.symbol]: e.target.value }))}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ))}
              </div>
              <motion.button
                className="calc-btn"
                onClick={handleCalc}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Hitung
              </motion.button>
              <AnimatePresence>
                {calcResult && (
                  <motion.div
                    className="calc-result"
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="result-label">{shape.formulas[activeFormula].name}</span>
                    <span className="result-value">{calcResult}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .formula-card {
          position: relative;
          background: linear-gradient(135deg, rgba(18,18,26,0.9) 0%, rgba(26,26,40,0.9) 100%);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 20px;
          padding: 24px;
          cursor: pointer;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
          overflow: hidden;
          backdrop-filter: blur(12px);
        }
        .formula-card:hover {
          border-color: var(--card-color);
          box-shadow: 0 0 40px rgba(var(--card-color), 0.15), 0 20px 60px rgba(0,0,0,0.4);
        }
        .card-glow {
          position: absolute;
          top: -40px;
          right: -40px;
          width: 180px;
          height: 180px;
          border-radius: 50%;
          background: var(--card-color);
          opacity: 0.06;
          filter: blur(40px);
          pointer-events: none;
        }
        .card-header {
          display: flex;
          align-items: flex-start;
          gap: 16px;
        }
        .shape-preview {
          flex-shrink: 0;
          width: 90px;
          height: 90px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .card-title-group {
          flex: 1;
          min-width: 0;
        }
        .card-index {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--card-accent);
          letter-spacing: 0.12em;
          opacity: 0.7;
        }
        .card-title {
          font-family: var(--font-display);
          font-size: clamp(18px, 2.5vw, 22px);
          font-weight: 800;
          color: #fff;
          margin: 2px 0 6px;
          letter-spacing: -0.02em;
        }
        .card-desc {
          font-size: 12px;
          color: var(--text-muted);
          line-height: 1.5;
          font-weight: 400;
        }
        .expand-btn {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 50%;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--card-accent);
          flex-shrink: 0;
          transition: background 0.2s, border-color 0.2s;
        }
        .expand-btn:hover {
          background: rgba(255,255,255,0.1);
          border-color: var(--card-color);
        }
        .formula-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 16px;
        }
        .pill {
          font-family: var(--font-mono);
          font-size: 10px;
          padding: 4px 10px;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.04);
          color: var(--text-muted);
          cursor: pointer;
          transition: all 0.2s;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }
        .pill:hover {
          border-color: var(--card-color);
          color: var(--card-accent);
        }
        .pill.active {
          background: var(--card-color);
          border-color: var(--card-color);
          color: #fff;
        }
        .card-body {
          margin-top: 20px;
        }
        .formula-display {
          background: rgba(0,0,0,0.3);
          border: 1px solid rgba(255,255,255,0.06);
          border-left: 3px solid var(--card-color);
          border-radius: 12px;
          padding: 16px 20px;
          margin-bottom: 20px;
        }
        .formula-text {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .formula-name-label {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--card-accent);
          font-family: var(--font-mono);
          opacity: 0.7;
        }
        .formula-value {
          font-family: var(--font-mono);
          font-size: clamp(18px, 3vw, 26px);
          font-weight: 700;
          color: #fff;
          letter-spacing: 0.04em;
        }
        .variables-section {
          margin-bottom: 20px;
        }
        .section-label {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--text-muted);
          font-family: var(--font-mono);
          margin-bottom: 10px;
        }
        .variables-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .var-item {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 8px;
          padding: 6px 12px;
        }
        .var-symbol {
          font-family: var(--font-mono);
          font-size: 14px;
          font-weight: 700;
          color: var(--card-accent);
        }
        .var-meaning {
          font-size: 12px;
          color: var(--text-muted);
        }
        .calculator-section {
          background: rgba(0,0,0,0.2);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 12px;
          padding: 16px;
        }
        .calc-inputs {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 10px;
          margin: 12px 0;
        }
        .input-group {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .input-label {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--card-accent);
          font-weight: 700;
        }
        .calc-input {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          padding: 8px 12px;
          color: #fff;
          font-family: var(--font-mono);
          font-size: 13px;
          outline: none;
          transition: border-color 0.2s;
          width: 100%;
        }
        .calc-input:focus {
          border-color: var(--card-color);
        }
        .calc-input::placeholder {
          color: rgba(120,120,160,0.5);
          font-size: 11px;
        }
        .calc-btn {
          background: var(--card-color);
          border: none;
          border-radius: 10px;
          padding: 10px 24px;
          color: #fff;
          font-family: var(--font-display);
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          letter-spacing: 0.04em;
          transition: filter 0.2s;
        }
        .calc-btn:hover {
          filter: brightness(1.2);
        }
        .calc-result {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 12px;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--card-color);
          border-radius: 10px;
          padding: 12px 16px;
        }
        .result-label {
          font-size: 11px;
          color: var(--text-muted);
          font-family: var(--font-mono);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .result-value {
          font-family: var(--font-mono);
          font-size: 20px;
          font-weight: 700;
          color: var(--card-accent);
        }
      `}</style>
    </motion.div>
  )
}
