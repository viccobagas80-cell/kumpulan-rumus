# Bangun Ruang — Rumus Matematika 3D Interaktif

Aplikasi web modern untuk menjelajahi rumus matematika bangun ruang 3D secara interaktif, dibangun dengan Next.js dan TypeScript.

## Fitur

- **8 Bangun Ruang Lengkap**: Kubus, Balok, Bola, Tabung, Kerucut, Limas Segiempat, Prisma Segitiga, Limas Segitiga
- **28+ Rumus**: Volume, Luas Permukaan, dan rumus turunan untuk setiap bangun
- **Animasi 3D Real-time**: Setiap bangun ruang memiliki animasi SVG 3D yang unik
- **Kalkulator Terintegrasi**: Hitung langsung di kartu dengan input variabel yang intuitif
- **Particle Field**: Latar belakang canvas animasi dengan koneksi partikel
- **Filter & Pencarian**: Filter berdasarkan kategori (Beraturan, Lengkung, Limas, Prisma)
- **Fully Responsive**: Optimal di mobile dan desktop

## Teknologi

- **Next.js 16** — App Router, SSR/SSG
- **TypeScript** — Type safety penuh
- **Framer Motion** — Animasi halus dan interaktif
- **Canvas API** — Particle field efek latar
- **CSS Variables** — Dark theme konsisten
- **Styled JSX** — Scoped styles per komponen

## Cara Menjalankan Lokal

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build
npm start
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Struktur Proyek

```
app/
  layout.tsx      # Root layout dengan Google Fonts
  page.tsx        # Halaman utama dengan grid kartu
  globals.css     # CSS variables & reset
components/
  FormulaCard.tsx    # Kartu interaktif per bangun ruang
  ShapeRenderer.tsx  # Komponen SVG 3D animasi
  FilterBar.tsx      # Pencarian & filter kategori
  ParticleField.tsx  # Canvas particle background
lib/
  shapes.ts       # Data rumus semua bangun ruang
```
