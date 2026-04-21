export interface Formula {
  name: string
  label: string
  color: string
  accentColor: string
  description: string
  variables: { symbol: string; meaning: string }[]
  formulas: { name: string; formula: string; latex?: string }[]
  svgPath: string
}

export const shapes: Formula[] = [
  {
    name: 'kubus',
    label: 'Kubus',
    color: '#6c63ff',
    accentColor: '#9d97ff',
    description: 'Bangun ruang beraturan dengan 6 sisi persegi yang sama besar',
    variables: [
      { symbol: 's', meaning: 'panjang rusuk' },
      { symbol: 'V', meaning: 'volume' },
      { symbol: 'L', meaning: 'luas permukaan' },
    ],
    formulas: [
      { name: 'Volume', formula: 'V = s³' },
      { name: 'Luas Permukaan', formula: 'L = 6s²' },
      { name: 'Diagonal Ruang', formula: 'd = s√3' },
      { name: 'Diagonal Bidang', formula: 'db = s√2' },
    ],
    svgPath: 'M 50 20 L 80 35 L 80 70 L 50 85 L 20 70 L 20 35 Z M 50 20 L 50 55 M 80 35 L 50 55 M 20 70 L 50 55',
  },
  {
    name: 'balok',
    label: 'Balok',
    color: '#ff6584',
    accentColor: '#ff8fa3',
    description: 'Bangun ruang dengan 6 sisi persegi panjang yang saling berhadapan sama besar',
    variables: [
      { symbol: 'p', meaning: 'panjang' },
      { symbol: 'l', meaning: 'lebar' },
      { symbol: 't', meaning: 'tinggi' },
    ],
    formulas: [
      { name: 'Volume', formula: 'V = p × l × t' },
      { name: 'Luas Permukaan', formula: 'L = 2(pl + pt + lt)' },
      { name: 'Diagonal Ruang', formula: 'd = √(p² + l² + t²)' },
    ],
    svgPath: 'M 15 35 L 55 35 L 55 75 L 15 75 Z M 55 35 L 75 20 L 75 60 L 55 75 M 15 35 L 35 20 L 75 20',
  },
  {
    name: 'bola',
    label: 'Bola',
    color: '#43e97b',
    accentColor: '#76f5a0',
    description: 'Bangun ruang simetris dengan semua titik permukaan berjarak sama dari pusat',
    variables: [
      { symbol: 'r', meaning: 'jari-jari' },
      { symbol: 'π', meaning: '3.14159...' },
    ],
    formulas: [
      { name: 'Volume', formula: 'V = ⁴⁄₃πr³' },
      { name: 'Luas Permukaan', formula: 'L = 4πr²' },
      { name: 'Keliling Besar', formula: 'K = 2πr' },
    ],
    svgPath: '',
  },
  {
    name: 'tabung',
    label: 'Tabung',
    color: '#f8c847',
    accentColor: '#fad96e',
    description: 'Bangun ruang dengan dua lingkaran sejajar dihubungkan selimut tegak',
    variables: [
      { symbol: 'r', meaning: 'jari-jari alas' },
      { symbol: 't', meaning: 'tinggi' },
      { symbol: 'π', meaning: '3.14159...' },
    ],
    formulas: [
      { name: 'Volume', formula: 'V = πr²t' },
      { name: 'Luas Permukaan', formula: 'L = 2πr(r + t)' },
      { name: 'Luas Selimut', formula: 'Ls = 2πrt' },
      { name: 'Luas Alas/Tutup', formula: 'La = πr²' },
    ],
    svgPath: '',
  },
  {
    name: 'kerucut',
    label: 'Kerucut',
    color: '#f97316',
    accentColor: '#fb923c',
    description: 'Bangun ruang dengan alas lingkaran dan sisi lengkung mengerucut ke puncak',
    variables: [
      { symbol: 'r', meaning: 'jari-jari alas' },
      { symbol: 't', meaning: 'tinggi' },
      { symbol: 's', meaning: 'garis pelukis' },
    ],
    formulas: [
      { name: 'Volume', formula: 'V = ⅓πr²t' },
      { name: 'Luas Permukaan', formula: 'L = πr(r + s)' },
      { name: 'Luas Selimut', formula: 'Ls = πrs' },
      { name: 'Garis Pelukis', formula: 's = √(r² + t²)' },
    ],
    svgPath: '',
  },
  {
    name: 'limas-segiempat',
    label: 'Limas Segiempat',
    color: '#ec4899',
    accentColor: '#f472b6',
    description: 'Bangun ruang dengan alas persegi dan empat sisi segitiga menuju satu puncak',
    variables: [
      { symbol: 's', meaning: 'panjang sisi alas' },
      { symbol: 't', meaning: 'tinggi limas' },
      { symbol: 'ta', meaning: 'tinggi apotema' },
    ],
    formulas: [
      { name: 'Volume', formula: 'V = ⅓ × s² × t' },
      { name: 'Luas Permukaan', formula: 'L = s² + 2s × ta' },
      { name: 'Luas Alas', formula: 'La = s²' },
      { name: 'Apotema', formula: 'ta = √(t² + (s/2)²)' },
    ],
    svgPath: '',
  },
  {
    name: 'prisma-segitiga',
    label: 'Prisma Segitiga',
    color: '#06b6d4',
    accentColor: '#22d3ee',
    description: 'Bangun ruang dengan dua alas segitiga sejajar dihubungkan tiga sisi persegi panjang',
    variables: [
      { symbol: 'a', meaning: 'alas segitiga' },
      { symbol: 't', meaning: 'tinggi segitiga' },
      { symbol: 'T', meaning: 'panjang prisma' },
    ],
    formulas: [
      { name: 'Volume', formula: 'V = ½ × a × t × T' },
      { name: 'Luas Permukaan', formula: 'L = 2 × La + K × T' },
      { name: 'Luas Alas', formula: 'La = ½ × a × t' },
      { name: 'Keliling Alas', formula: 'K = a + b + c' },
    ],
    svgPath: '',
  },
  {
    name: 'limas-segitiga',
    label: 'Limas Segitiga',
    color: '#8b5cf6',
    accentColor: '#a78bfa',
    description: 'Tetrahedron — bangun ruang dengan empat sisi segitiga, semua rusuk bisa berbeda',
    variables: [
      { symbol: 'La', meaning: 'luas alas' },
      { symbol: 't', meaning: 'tinggi limas' },
    ],
    formulas: [
      { name: 'Volume', formula: 'V = ⅓ × La × t' },
      { name: 'Luas Permukaan', formula: 'L = La + ΣLsisi' },
      { name: 'Tetrahedron Reguler', formula: 'V = (a³√2)/12' },
      { name: 'Luas Tetrahedron', formula: 'L = a²√3' },
    ],
    svgPath: '',
  },
]
