'use client'

import { motion } from 'framer-motion'

interface FilterBarProps {
  search: string
  onSearch: (v: string) => void
  activeFilter: string
  onFilter: (v: string) => void
  count: number
}

const FILTERS = [
  { label: 'Semua', value: 'all' },
  { label: 'Beraturan', value: 'beraturan' },
  { label: 'Lengkung', value: 'lengkung' },
  { label: 'Limas', value: 'limas' },
  { label: 'Prisma', value: 'prisma' },
]

export default function FilterBar({ search, onSearch, activeFilter, onFilter, count }: FilterBarProps) {
  return (
    <motion.div
      className="filter-bar"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="search-wrap">
        <svg className="search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
          <line x1="11" y1="11" x2="15" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder="Cari bangun ruang..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
        {search && (
          <button className="clear-btn" onClick={() => onSearch('')}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <line x1="1" y1="1" x2="11" y2="11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="11" y1="1" x2="1" y2="11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>

      <div className="filter-chips">
        {FILTERS.map((f) => (
          <motion.button
            key={f.value}
            className={`chip ${activeFilter === f.value ? 'active' : ''}`}
            onClick={() => onFilter(f.value)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            {f.label}
          </motion.button>
        ))}
      </div>

      <div className="count-badge">
        <span>{count}</span> bangun
      </div>

      <style jsx>{`
        .filter-bar {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 32px;
        }
        .search-wrap {
          position: relative;
          flex: 1;
          min-width: 200px;
          max-width: 320px;
          display: flex;
          align-items: center;
        }
        .search-icon {
          position: absolute;
          left: 12px;
          color: #7878a0;
          pointer-events: none;
        }
        .search-input {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          padding: 10px 36px;
          color: #e8e8f0;
          font-family: var(--font-display);
          font-size: 13px;
          outline: none;
          transition: border-color 0.2s;
        }
        .search-input:focus {
          border-color: #6c63ff;
        }
        .search-input::placeholder {
          color: #7878a0;
        }
        .clear-btn {
          position: absolute;
          right: 12px;
          background: none;
          border: none;
          cursor: pointer;
          color: #7878a0;
          display: flex;
          padding: 2px;
        }
        .clear-btn:hover {
          color: #e8e8f0;
        }
        .filter-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .chip {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          padding: 6px 14px;
          color: #7878a0;
          font-family: var(--font-display);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          letter-spacing: 0.02em;
        }
        .chip:hover {
          border-color: #6c63ff;
          color: #9d97ff;
        }
        .chip.active {
          background: #6c63ff;
          border-color: #6c63ff;
          color: #fff;
        }
        .count-badge {
          font-family: var(--font-mono);
          font-size: 11px;
          color: #7878a0;
          margin-left: auto;
        }
        .count-badge span {
          color: #6c63ff;
          font-weight: 700;
          font-size: 14px;
        }
        @media (max-width: 600px) {
          .count-badge { display: none; }
        }
      `}</style>
    </motion.div>
  )
}
