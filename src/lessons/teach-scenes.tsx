import { memo, type ReactNode } from 'react'

/**
 * Pixel-art rooms behind the comic teaching slides, drawn on a coarse 192 × 108
 * grid with crisp edges so every block reads as a chunky pixel at any size.
 *
 * The palette is light and calm on purpose: pale skies, soft greens, warm wood
 * and creams, pastel accents. Nothing neon, nothing dark, nothing that fights
 * the panels in front for attention.
 *
 * 10 rooms × 5 moods = 50 backgrounds. A mood tints the sky and the walls,
 * dresses the trees for the season, turns the accents and reshuffles the
 * furniture, so the same room feels like a different day. backdropFor() hands
 * each slide of a deck a different one.
 */

export type Room = 'classroom' | 'library' | 'garden' | 'hallway' | 'lab' | 'art' | 'field' | 'canteen' | 'park' | 'hills'
export const ROOMS_ORDER: Room[] = ['classroom', 'garden', 'library', 'field', 'lab', 'park', 'hallway', 'hills', 'art', 'canteen']

type Mood = {
  sky: [string, string, string]
  wall: [string, string]
  floor: [string, string]
  leaf: [string, string]
  grass: [string, string]
  board: string
  turn: number
}

const MOODS: Mood[] = [
  // morning
  { sky: ['#cdebfd', '#ddf2fe', '#ecf8ff'], wall: ['#fbecc9', '#f0d3a6'], floor: ['#e2bb8e', '#cfa476'], leaf: ['#a8d8a8', '#bde3b5'], grass: ['#a9da92', '#9fd488'], board: '#7fa894', turn: 0 },
  // mint
  { sky: ['#d4f0f4', '#e2f6f7', '#effafa'], wall: ['#e3f3ea', '#cfe7da'], floor: ['#dcc3a0', '#c8ac86'], leaf: ['#9fd3b8', '#b8e2cb'], grass: ['#b3dfa0', '#a6d892'], board: '#8fb0c9', turn: 2 },
  // peach dawn, blossom on the trees
  { sky: ['#fde3d3', '#fdeee2', '#fff6ee'], wall: ['#fde6dc', '#f6cfc0'], floor: ['#e8c49c', '#d6ab80'], leaf: ['#f3c6d3', '#f8dbe4'], grass: ['#b9dd9c', '#acd68e'], board: '#93ad8f', turn: 4 },
  // lavender
  { sky: ['#e4e1f7', '#eeecfa', '#f6f5fd'], wall: ['#ece8f8', '#dcd5f0'], floor: ['#d9c2a8', '#c5ab8e'], leaf: ['#a8d4b0', '#c0e1c5'], grass: ['#aedb98', '#a1d48a'], board: '#9aa3c8', turn: 6 },
  // butter, soft autumn
  { sky: ['#d6ecfa', '#e6f3fc', '#f3f9fe'], wall: ['#fbf3d6', '#f1e2b0'], floor: ['#e6c79e', '#d2af84'], leaf: ['#f3c98f', '#f8dcaa'], grass: ['#c3dd9a', '#b6d68c'], board: '#8ea98a', turn: 1 },
]

const W = 192
const H = 108

type R = [x: number, y: number, w: number, h: number, fill: string]
const rects = (list: R[], key = '') => list.map(([x, y, w, h, f], i) => <rect key={`${key}${i}`} x={x} y={y} width={w} height={h} fill={f} />)

/** A repeatable random run, so a room looks the same on every visit. */
function rng(seed: number) {
  let s = seed
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff
    return s / 0x7fffffff
  }
}

/** Soft accents used across the rooms. */
const PASTEL = ['#f4b8b0', '#a9c8ef', '#a8d8a8', '#f8d49a', '#cbb8ec', '#f9e7a0', '#9fd8cf', '#f3bfd3']
const accent = (m: Mood, i: number) => PASTEL[(i + m.turn) % PASTEL.length]

function clouds(list: [number, number][]): R[] {
  return list.flatMap(([x, y]): R[] => [
    [x, y + 3, 24, 5, '#fff'],
    [x + 5, y, 12, 4, '#fff'],
    [x + 2, y + 8, 20, 1, '#eef6fb'],
  ])
}

function sky(m: Mood, h1: number, h2: number, h3: number): R[] {
  return [
    [0, 0, W, h1, m.sky[0]],
    [0, h1, W, h2, m.sky[1]],
    [0, h1 + h2, W, h3, m.sky[2]],
  ]
}

function floorPlanks(y: number, m: Mood): R[] {
  const [base, line] = m.floor
  const out: R[] = [[0, y, W, H - y, base]]
  for (let r = y + 5; r < H; r += 6) out.push([0, r, W, 1, line])
  for (let r = 0, k = 0; r < H - y; r += 6, k++) for (let x = (k % 2) * 14; x < W; x += 28) out.push([x, y + r, 1, 5, line])
  return out
}

function windowAt(x: number, y: number, w: number, h: number, m: Mood): R[] {
  return [
    [x - 2, y - 2, w + 4, h + 4, '#c89a6c'],
    [x, y, w, h, m.sky[0]],
    [x, y + h - 6, w, 6, m.sky[2]],
    [x + 3, y + 4, 8, 3, '#fff'],
    [x + 6, y + 2, 4, 2, '#fff'],
    [x + Math.floor(w / 2) - 1, y, 2, h, '#c89a6c'],
    [x, y + Math.floor(h / 2) - 1, w, 2, '#c89a6c'],
  ]
}

function desk(x: number, y: number, m: Mood, i: number): R[] {
  return [
    [x, y, 26, 3, '#d4a676'],
    [x, y + 3, 26, 1, '#b5875a'],
    [x + 2, y + 4, 2, 9, '#b5875a'],
    [x + 22, y + 4, 2, 9, '#b5875a'],
    [x + 6, y - 2, 6, 2, '#fff'],
    [x + 15, y - 3, 3, 3, accent(m, i)],
  ]
}

function tree(x: number, y: number, m: Mood): R[] {
  return [
    [x + 4, y + 10, 3, 12, '#c9a27a'],
    [x, y, 11, 11, m.leaf[0]],
    [x + 2, y - 3, 7, 4, m.leaf[1]],
    [x + 1, y + 2, 3, 2, m.leaf[1]],
  ]
}

function plant(x: number, y: number, m: Mood): R[] {
  return [
    [x, y + 6, 8, 7, '#e3a598'],
    [x + 1, y + 5, 6, 1, '#d18f82'],
    [x + 2, y, 4, 6, m.leaf[0]],
    [x, y + 2, 3, 3, m.leaf[1]],
    [x + 5, y + 1, 3, 3, m.leaf[1]],
  ]
}

/** Rolling ground: a stepped curve from y = base, filled to the bottom. */
function hill(base: number, amp: number, period: number, phase: number, fill: string): R[] {
  const out: R[] = []
  for (let x = 0; x < W; x += 2) {
    const y = Math.round(base - amp * Math.sin(((x + phase) / period) * Math.PI * 2))
    out.push([x, y, 2, H - y, fill])
  }
  return out
}

function flowers(y0: number, y1: number, n: number, seed: number, m: Mood): R[] {
  const r = rng(seed)
  const out: R[] = []
  for (let i = 0; i < n; i++) {
    const x = Math.floor(r() * (W - 4))
    const y = y0 + Math.floor(r() * (y1 - y0))
    const c = accent(m, i)
    out.push([x + 1, y, 2, 1, c], [x, y + 1, 4, 1, c], [x + 1, y + 2, 2, 1, c], [x + 1, y + 1, 2, 1, '#fff6c8'])
  }
  return out
}

/** Bunting across the top of a room, on some days. */
function bunting(y: number, m: Mood): R[] {
  const out: R[] = [[0, y, W, 1, '#d6c3a8']]
  for (let x = 4; x < W; x += 12) out.push([x, y + 1, 6, 3, accent(m, x / 12)], [x + 1, y + 4, 4, 2, accent(m, x / 12)], [x + 2, y + 6, 2, 1, accent(m, x / 12)])
  return out
}

const DRAW: Record<Room, (m: Mood, v: number) => ReactNode> = {
  classroom: (m, v) => (
    <>
      {rects([
        [0, 0, W, 78, m.wall[0]],
        [0, 62, W, 16, m.wall[1]],
        [0, 61, W, 1, '#d9b685'],
      ])}
      {v % 2 === 0 && rects(bunting(2, m))}
      {rects(windowAt(8, 18, 30, 30, m))}
      {rects(windowAt(154, 18, 30, 30, m))}
      {rects([
        [52, 14, 88, 40, '#c89a6c'],
        [55, 17, 82, 34, m.board],
        [60, 22, 20, 2, '#eef6f0'],
        [60, 27, 30, 2, '#eef6f0'],
        [60, 32, 14, 2, '#f9e7a0'],
        [100, 22, 28, 2, '#eef6f0'],
        [100, 27, 18, 2, '#eef6f0'],
        [52, 54, 88, 3, '#d4a676'],
        [70, 52, 6, 2, '#fff'],
        [82, 52, 4, 2, '#f9e7a0'],
      ])}
      {v % 2 === 1 &&
        rects([
          [92, 4, 8, 8, '#fff'],
          [91, 3, 10, 1, '#8b8fa8'],
          [91, 12, 10, 1, '#8b8fa8'],
          [95, 6, 1, 3, '#8b8fa8'],
          [95, 8, 3, 1, '#8b8fa8'],
        ])}
      {rects(plant(42, 48, m), 'p')}
      {rects(floorPlanks(78, m))}
      {[0, 1, 2, 3].map((i) => rects(desk([10, 46, 120, 156][i] + ((v * 5) % 9), [86, 90, 90, 86][i], m, i), `d${i}`))}
    </>
  ),

  library: (m, v) => {
    const r = rng(7 + v * 101)
    const books: R[] = []
    for (let shelf = 0; shelf < 4; shelf++) {
      const y = 10 + shelf * 18
      for (const [x0, x1] of [
        [4, 88],
        [104, 188],
      ]) {
        let x = x0
        while (x < x1 - 3) {
          const w = 3 + Math.floor(r() * 3)
          const h = 10 + Math.floor(r() * 5)
          books.push([x, y + 15 - h, w, h, accent(m, Math.floor(r() * PASTEL.length))])
          books.push([x, y + 15 - h + 2, w, 1, 'rgba(255,255,255,0.5)'])
          x += w + (r() < 0.15 ? 3 : 0)
        }
      }
    }
    return (
      <>
        {rects([[0, 0, W, H, m.wall[0]]])}
        {rects([
          [2, 6, 88, 76, '#d1a97f'],
          [102, 6, 88, 76, '#d1a97f'],
          [4, 8, 84, 72, '#e9d2b4'],
          [104, 8, 84, 72, '#e9d2b4'],
        ])}
        {rects(books)}
        {rects([0, 1, 2, 3].flatMap((s): R[] => [
          [2, 25 + s * 18, 88, 3, '#c49870'],
          [102, 25 + s * 18, 88, 3, '#c49870'],
        ]))}
        {rects([
          [92, 30, 8, 18, '#fff'],
          [93, 32, 6, 1, '#c9b8a6'],
          [93, 35, 6, 1, '#c9b8a6'],
          [0, 82, W, H - 82, accent(m, 0)],
          [0, 82, W, 2, m.wall[1]],
          [20, 92, 152, 2, 'rgba(255,255,255,0.35)'],
          [20, 100, 152, 2, 'rgba(255,255,255,0.35)'],
        ])}
      </>
    )
  },

  garden: (m, v) => (
    <>
      {rects(sky(m, 24, 12, 12))}
      {rects(clouds([
        [18 + v * 6, 8],
        [120 - v * 4, 5],
        [160, 18],
      ]))}
      {/* A low brick wall with a white picket fence on top. */}
      {rects([[0, 44, W, 18, '#f1d9c4']])}
      {rects(Array.from({ length: 48 }, (_, i): R => [(i % 16) * 12 + (Math.floor(i / 16) % 2) * 6, 46 + Math.floor(i / 16) * 6, 11, 5, '#f7e6d6']))}
      {rects(Array.from({ length: 32 }, (_, i): R => [i * 6 + 1, 34, 3, 10, '#fff']))}
      {rects([[0, 37, W, 2, '#fff']])}
      {rects(tree(10, 22, m), 't1')}
      {rects(tree(170, 24, m), 't2')}
      {rects([
        [0, 62, W, H - 62, m.grass[0]],
        [0, 62, W, 3, m.grass[1]],
        [74, 62, 44, H - 62, '#f2e2c4'],
        [70, 76, 52, H - 76, '#f2e2c4'],
      ])}
      {rects([0, 1, 2, 3, 4, 5].flatMap((i): R[] => [
        [6 + i * 10, 66, 8, 6, m.leaf[0]],
        [128 + i * 10, 66, 8, 6, m.leaf[0]],
      ]))}
      {rects(flowers(74, 104, 26, 3 + v * 17, m))}
    </>
  ),

  hallway: (m, v) => {
    const lockers: R[] = []
    for (let i = 0; i < 12; i++) {
      const x = 2 + i * 16
      const c = accent(m, i % 3 === 1 ? 5 : 6)
      lockers.push([x, 16, 14, 64, c], [x, 16, 14, 1, 'rgba(0,0,0,0.08)'], [x + 13, 16, 1, 64, 'rgba(0,0,0,0.08)'])
      for (let s = 0; s < 3; s++) lockers.push([x + 3, 20 + s * 3, 8, 1, 'rgba(0,0,0,0.08)'])
      lockers.push([x + 10, 46, 2, 6, '#ffffff'])
    }
    return (
      <>
        {rects([
          [0, 0, W, 16, m.wall[0]],
          [0, 12, W, 4, m.wall[1]],
        ])}
        {v % 2 === 1 && rects(bunting(1, m))}
        {rects(lockers)}
        {rects([
          [0, 80, W, H - 80, '#efebe3'],
          [0, 80, W, 2, '#d6d0c3'],
        ])}
        {rects([0, 1, 2, 3, 4, 5].map((i): R => [i * 36 + (v % 3) * 6, 88, 18, 20, '#f6f3ee']))}
      </>
    )
  },

  lab: (m, v) => {
    const tiles: R[] = []
    for (let y = 0; y < 70; y += 8) tiles.push([0, y, W, 1, 'rgba(255,255,255,0.55)'])
    for (let x = 0; x < W; x += 8) tiles.push([x, 0, 1, 70, 'rgba(255,255,255,0.55)'])
    const flasks: R[] = []
    ;[14, 34, 52, 136, 156, 174].forEach((x, i) => {
      flasks.push([x + 3, 52, 4, 6, '#f4fbff'], [x, 58, 10, 10, '#f4fbff'], [x + 1, 62, 8, 6, accent(m, i + v)], [x + 3, 50, 4, 2, '#b8bfd0'])
    })
    return (
      <>
        {rects([[0, 0, W, 70, m.wall[0]]])}
        {rects(tiles)}
        {rects([
          [70, 8, 52, 34, '#fff'],
          [70, 8, 52, 2, '#c7cede'],
        ])}
        {rects(
          [0, 1, 2, 3, 4, 5].flatMap((i): R[] => [
            [74 + (i % 3) * 16, 13 + Math.floor(i / 3) * 14, 12, 10, accent(m, i)],
            [77 + (i % 3) * 16, 16 + Math.floor(i / 3) * 14, 5, 2, '#fff'],
          ])
        )}
        {rects(flasks)}
        {rects([
          [0, 68, W, 8, '#c7cede'],
          [0, 76, W, 4, '#b4bccf'],
          [0, 80, W, H - 80, '#f5f6f9'],
        ])}
        {rects(Array.from({ length: 24 }, (_, i): R => [(i % 12) * 16 + (Math.floor(i / 12) % 2) * 8, 84 + Math.floor(i / 12) * 12, 8, 12, '#e6e9f0']))}
      </>
    )
  },

  art: (m, v) => {
    const r = rng(23 + v * 37)
    const splats: R[] = []
    for (let i = 0; i < 16; i++) {
      const x = Math.floor(r() * 180)
      const y = Math.floor(r() * 60)
      const c = accent(m, i)
      splats.push([x, y, 6, 4, c], [x + 1, y - 1, 4, 6, c], [x + 7, y + 1, 2, 2, c])
    }
    return (
      <>
        {rects([[0, 0, W, 76, m.wall[0]]])}
        {rects(splats)}
        {rects([
          [10, 30, 34, 28, '#fff'],
          [10, 30, 34, 2, '#d4a676'],
          [14, 40, 10, 10, accent(m, 1)],
          [26, 36, 14, 6, accent(m, 5)],
          [24, 46, 16, 8, accent(m, 2)],
          [25, 58, 3, 30, '#d4a676'],
          [148, 26, 34, 28, '#fff'],
          [148, 26, 34, 2, '#d4a676'],
          [154, 34, 22, 14, accent(m, 7)],
          [160, 38, 8, 6, accent(m, 0)],
          [163, 54, 3, 34, '#d4a676'],
          [0, 76, W, H - 76, m.floor[0]],
          [0, 76, W, 2, m.floor[1]],
        ])}
        {rects(plant(176, 62, m), 'p')}
      </>
    )
  },

  field: (m, v) => {
    const windows: R[] = []
    for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) windows.push([54 + i * 9, 28 + row * 8, 5, 4, m.sky[0]])
    return (
      <>
        {rects(sky(m, 20, 14, 22))}
        {rects(clouds([
          [14 + v * 5, 10],
          [80, 6 + v],
          [150 - v * 6, 14],
        ]))}
        {rects([
          [50, 24, 88, 32, '#f7ead2'],
          [46, 20, 96, 4, '#e3a598'],
          [88, 46, 12, 10, '#d4a676'],
        ])}
        {rects(windows)}
        {rects([6, 30, 160, 180].flatMap((x) => tree(x, 34, m)))}
        {rects([
          [0, 56, W, H - 56, m.grass[0]],
          [0, 66, W, 22, '#e9a27f'],
          [0, 72, W, 1, '#fff'],
          [0, 79, W, 1, '#fff'],
          [0, 86, W, 1, '#fff'],
          [0, 92, W, H - 92, m.grass[1]],
        ])}
      </>
    )
  },

  canteen: (m, v) => {
    const awning: R[] = []
    for (let i = 0; i < 24; i++) awning.push([i * 8, 14, 8, 8, i % 2 ? '#fffaf2' : accent(m, 0)])
    const tiles: R[] = []
    for (let y = 22; y < 74; y += 6) for (let x = (y / 6) % 2 ? 3 : 0; x < W; x += 6) tiles.push([x, y, 5, 5, 'rgba(255,255,255,0.55)'])
    const tables: R[] = []
    ;[8, 70, 132].forEach((x, i) => {
      tables.push([x, 86, 52, 4, '#f2cf93'], [x + 4, 90, 3, 12, '#d4a676'], [x + 45, 90, 3, 12, '#d4a676'], [x + 6, 96, 10, 3, accent(m, i + 1)], [x + 36, 96, 10, 3, accent(m, i + 1)])
    })
    const board = (x: number): R[] => [
      [x, 28, 26, 30, '#c89a6c'],
      [x + 2, 30, 22, 26, '#f9f3e6'],
      [x + 4, 33, 14, 2, accent(m, 0)],
      [x + 4, 38, 18, 2, '#c9b8a6'],
      [x + 4, 43, 12, 2, '#c9b8a6'],
      [x + 4, 48, 16, 2, '#c9b8a6'],
    ]
    return (
      <>
        {rects([
          [0, 0, W, 14, '#fbf0cf'],
          [0, 22, W, 52, m.wall[0]],
        ])}
        {rects(awning)}
        {rects(tiles)}
        {rects(board(3), 'l')}
        {rects(board(163), 'r')}
        {v % 2 === 0 && rects(plant(34, 61, m), 'p')}
        {rects([
          [0, 74, W, H - 74, '#f3e6cd'],
          [0, 74, W, 2, '#e3d2b0'],
        ])}
        {rects(tables)}
      </>
    )
  },

  park: (m, v) => {
    const ripples: R[] = []
    const r = rng(11 + v * 13)
    for (let i = 0; i < 14; i++) ripples.push([Math.floor(r() * 170) + 6, 66 + Math.floor(r() * 14), 8 + Math.floor(r() * 8), 1, 'rgba(255,255,255,0.6)'])
    return (
      <>
        {rects(sky(m, 26, 14, 10))}
        {rects(clouds([
          [24 + v * 7, 8],
          [104, 12 - v],
          [156, 4],
        ]))}
        {rects(hill(54, 5, 96, 10 + v * 9, m.grass[0]))}
        {rects(hill(60, 3, 64, 40, m.grass[1]))}
        {rects([
          [16, 62, 160, 22, '#c7e5f2'],
          [12, 64, 168, 18, '#c7e5f2'],
          [16, 62, 160, 1, '#b5dbea'],
        ])}
        {rects(ripples)}
        {rects([
          [0, 84, W, H - 84, m.grass[0]],
          [0, 84, W, 2, m.grass[1]],
        ])}
        {rects(tree(6, 44, m), 'a')}
        {rects(tree(176, 46, m), 'b')}
        {rects([
          [138, 90, 30, 3, '#d4a676'],
          [138, 86, 30, 2, '#d4a676'],
          [140, 93, 2, 6, '#b5875a'],
          [164, 93, 2, 6, '#b5875a'],
          [60 + v * 12, 72, 6, 3, '#fff'],
          [64 + v * 12, 70, 3, 2, '#fff'],
          [66 + v * 12, 72, 2, 1, '#f8d49a'],
        ])}
        {rects(flowers(90, 104, 14, 9 + v * 7, m))}
      </>
    )
  },

  hills: (m, v) => (
    <>
      {rects(sky(m, 22, 20, 20))}
      {rects([
        [150 - v * 20, 10, 14, 14, '#fff3c4'],
        [147 - v * 20, 13, 20, 8, '#fff3c4'],
      ])}
      {rects(clouds([
        [16, 10],
        [70 + v * 4, 4],
        [112, 16],
      ]))}
      {rects(hill(58, 7, 120, 20 + v * 15, '#dcefcf'))}
      {rects(hill(70, 6, 90, 70, m.grass[0]))}
      {rects(hill(84, 5, 70, 5 + v * 11, m.grass[1]))}
      {rects([...tree(30, 46, m), ...tree(140, 54, m), ...tree(168, 50, m)])}
      {rects(flowers(90, 104, 18, 21 + v * 5, m))}
      {rects([
        [96, 24, 6, 6, accent(m, 0)],
        [97, 30, 1, 1, '#c9a27a'],
        [98, 31, 1, 1, '#c9a27a'],
        [99, 32, 1, 1, '#c9a27a'],
        [100, 33, 1, 1, '#c9a27a'],
      ])}
    </>
  ),
}

export const PixelRoom = memo(function PixelRoom({ room, mood = 0 }: { room: Room; mood?: number }) {
  const m = MOODS[mood % MOODS.length]
  return (
    <svg className="cm-room" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges" aria-hidden>
      {DRAW[room](m, mood % MOODS.length)}
    </svg>
  )
})

/** 50 backdrops in a fixed order that never puts the same room twice in a row. */
export const BACKDROPS: { room: Room; mood: number }[] = Array.from({ length: ROOMS_ORDER.length * MOODS.length }, (_, k) => ({
  room: ROOMS_ORDER[k % ROOMS_ORDER.length],
  mood: (Math.floor(k / ROOMS_ORDER.length) + k) % MOODS.length,
}))

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

/** The backdrop for slide `index` of `deck`: each slide of a deck gets a different one, and decks start at different places. */
export function backdropFor(deck: string, index: number) {
  return BACKDROPS[(hash(deck) + index * 7) % BACKDROPS.length]
}
