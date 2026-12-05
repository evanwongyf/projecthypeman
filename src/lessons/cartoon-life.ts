import { C, INK, beads, ci, dot, el, eye, eyes, ln, pa, po, rc, smile, type CartoonDef, type Shape } from './cartoon-kit'

/**
 * The cartoon set: the cast, the animals and the growing things.
 *
 * Shapes are listed back to front, so a leg written before a body tucks
 * behind it. Keep the outline weight alone -- it is what holds the set
 * together -- and give every face eyes with a shine, which is most of what
 * makes a shape read as a creature rather than a blob.
 */

/** Four legs under a side-on animal. */
const legs = (f: string, y = 16.2, h = 5.8, w = 2.7): Shape[] => [rc(5.6, y, w, h, f, 1.3), rc(9.6, y, w, h, f, 1.3), rc(14.4, y, w, h, f, 1.3), rc(18.2, y, w, h, f, 1.3)]

/** A side-on body: the barrel every farm and jungle animal is built on. */
const barrel = (f: string, cx = 13, cy = 12.4, rx = 7.6, ry = 5.4): Shape => el(cx, cy, rx, ry, f)

/**
 * A child of the cast, built on the same skeleton as `Face` in
 * `cce/Face.tsx` with its calm look and resting arms. Listed back to front
 * as that component draws it: neck, then arms (ink laid under the sleeve so
 * the outline keeps one weight round the bend), torso and collar, ears,
 * head, hair, and the face on top.
 */
function person(p: { skin: string; hair: string; hair2: string; top: string; top2: string; sleeve?: string; hairdo: 'bunches' | 'short' }): CartoonDef {
  const sleeve = p.sleeve ?? p.top
  const arms = ['M30 104Q16 118 14 134', 'M70 104Q84 118 86 134']
  const hands: [number, number][] = [
    [14, 134],
    [86, 134],
  ]
  const hair: Shape[] =
    p.hairdo === 'bunches'
      ? [
          pa('M20 44c0-17 13-28 30-28s30 11 30 28c-6-10-16-15-30-15s-24 5-30 15z', p.hair, { sw: 2.4 }),
          ln('M30 30c5-6 12-9 20-9', p.hair2, 2.6),
          ci(22, 37, 3.2, C.pink, { sw: 1.6 }),
          ci(78, 37, 3.2, C.pink, { sw: 1.6 }),
        ]
      : [
          pa('M21 44c0-17 13-28 29-28s29 11 29 28c-5-11-12-16-20-13-6 2-10 5-18 4-9-1-14 2-20 9z', p.hair, { sw: 2.4 }),
          ln('M30 30c5-6 12-9 20-9', p.hair2, 2.6),
        ]
  const eyeAt = (x: number): Shape[] => [el(x, 50, 6.8, 7.2, C.white, { sw: 1.6 }), dot(x + 0.4, 50.4, 3.2, INK), dot(x - 0.8, 49, 1.1, C.white)]
  return {
    box: [100, 150],
    s: [
      // neck, with the shadow the jaw casts and its two sides
      pa('M41 72h18v14c0 6 2 10 6 13H35c4-3 6-7 6-13z', p.skin, { s: null }),
      pa('M40 84q10 10 20 0v7q-10 9 -20 0z', '#000000', { s: null, op: 0.14 }),
      ln('M41 80v6c0 6-2 10-6 13M59 80v6c0 6 2 10 6 13', INK, 2.6),
      // arms and hands
      ...arms.flatMap((d) => [ln(d, INK, 16), ln(d, sleeve, 11)]),
      ...hands.map(([x, y]) => ci(x, y, 6.6, p.skin, { sw: 2.4 })),
      // torso and collar
      pa('M50 96c15 0 24 10 25 26l3 28H22l3-28c1-16 10-26 25-26z', p.top, { sw: 2.6 }),
      pa('M50 96c6 0 11 1 15 3l-15 13-15-13c4-2 9-3 15-3z', p.top2, { sw: 1.8 }),
      // bunches sit behind the head, tied off at the sides
      ...(p.hairdo === 'bunches' ? [ci(14, 38, 10, p.hair, { sw: 2.2 }), ci(86, 38, 10, p.hair, { sw: 2.2 })] : []),
      // ears and head
      el(17, 56, 6, 8, p.skin, { sw: 2.2 }),
      el(83, 56, 6, 8, p.skin, { sw: 2.2 }),
      pa('M50 16c19 0 30 13 30 33 0 22-13 40-30 40S20 71 20 49c0-20 11-33 30-33z', p.skin, { sw: 2.6 }),
      ...hair,
      // brows, eyes, nose and mouth
      ln('M30 34h14', INK, 3),
      ln('M56 34h14', INK, 3),
      ...eyeAt(37),
      ...eyeAt(63),
      { k: 'l', d: 'M50 58q3 5 -1 7', s: INK, sw: 1.8, op: 0.7 },
      ln('M38 70q12 7 24 0', INK, 2.6),
    ],
  }
}

export const CARTOON_LIFE: Record<string, CartoonDef> = {
  // ---- the cast -----------------------------------------------------------
  pip: {
    box: [24, 22],
    s: [
      // Pip the frog, facing front: two eye domes over a wide body.
      el(12, 14.5, 9.5, 7, C.green),
      el(12, 18.2, 7.4, 3.2, C.lime, { s: null }),
      ln('M4.6 15.2Q12 20.6 19.4 15.2', INK, 0.9),
      ci(6.6, 5.6, 4.3, C.green),
      ci(17.4, 5.6, 4.3, C.green),
      ...eye(6.6, 5.4, 2.4),
      ...eye(17.4, 5.4, 2.4),
      dot(5.4, 12.4, 1.5, C.pink),
      dot(18.6, 12.4, 1.5, C.pink),
      smile(12, 11.4, 3.2, 1.1),
    ],
  },
  bolt: {
    box: [22, 24],
    s: [
      // Bolt the robot: aerial, screen head, tracked body.
      ln('M11 3.4V1.4', C.yellowD, 1),
      ci(11, 1.1, 1.2, C.yellow),
      rc(2.6, 3.4, 16.8, 11.6, C.blue, 3),
      rc(4.6, 5.4, 12.8, 7.6, C.navy, 2.2),
      ...eyes(8, 14, 8.6, 1.7),
      ln('M8.4 11.4h5.2', C.cyan, 1),
      rc(4.4, 16, 13.2, 6.4, C.silver, 2.2),
      ci(8, 19.2, 1.5, C.red, { sw: 0.7 }),
      ci(13.4, 19.2, 1.5, C.yellow, { sw: 0.7 }),
      rc(0.6, 16.8, 3.2, 3.6, C.silver, 1.4),
      rc(18.2, 16.8, 3.2, 3.6, C.silver, 1.4),
    ],
  },
  // Jessie and Kai are drawn the way the Character and Citizenship cast is
  // (`cce/Face.tsx`): a standing figure with neck, arms and hands, torso and
  // collar, ears, brows and a nose, in that file's 100 x 150 box and line
  // weights, so a child in a maths deck and a child in an episode read as
  // the same hand.
  jessie: person({ skin: C.skin, hair: C.hair, hair2: '#6e4630', top: C.blue, top2: C.white, sleeve: C.white, hairdo: 'bunches' }),
  ravi: person({ skin: C.skinD, hair: C.black, hair2: '#3a3a48', top: C.white, top2: C.silver, hairdo: 'short' }),

  // ---- water ---------------------------------------------------------------
  duck: {
    box: [24, 20],
    s: [
      el(13, 13, 8.4, 5.4, C.yellow),
      pa('M18.6 9.4c2.6-1.6 4.6-.6 4.6-.6s-1.4 2.6-4 2.2z', C.yellowD, { sw: 0.7 }),
      ci(7.6, 6.6, 4.4, C.yellow),
      pa('M3.4 6.2c-2.4.2-3 1.4-3 1.4s1.2 1.4 3.2 1.2z', C.orange),
      ...beads(6.6, 6.6, 5.4, 1),
      ln('M7 16.8q2.6 2 5.8.6', C.orange, 1),
    ],
  },
  fish: {
    box: [24, 18],
    s: [
      pa('M3 9c4-6.4 11.6-6.6 15-3.2l-.2 6.4C14.4 15.6 7 15.4 3 9z', C.orange),
      po('17.6,5.8 23.4,2.4 22,9 23.4,15.6 17.6,12.2', C.orangeD),
      pa('M9 3.6c1.4-1.4 3.4-1.6 4.6-.4l-1 3z', C.orangeD, { sw: 0.7 }),
      ...beads(6.6, 6.6, 8.2, 1.1),
      ln('M11.6 5.6q1 3.4 0 6.8', C.orangeD, 0.9),
    ],
  },


  swan: {
    box: [24, 22],
    s: [
      el(13.6, 15.2, 8.6, 5.6, C.silver),
      pa('M6.4 17c1.6-3.6 5.4-5.6 9.6-5 .6 3.8-2.4 7-6.6 7.2-1.4 0-2.4-.8-3-2.2z', C.white, { sw: 0.8 }),
      pa('M10.2 6.6c-2.6 1.6-3.4 5.4-2.8 9.4l-3 .4C3.6 10.6 5.4 5 9.4 3z', C.white),
      ci(11.4, 4, 3.2, C.white),
      po('8.6,3.4 4,4.4 8.6,6', C.orange),
      dot(12, 3.2, 1, INK),
      dot(11.65, 2.85, 0.35, C.white),
      ln('M17 17.8q2.2 1.4 4 0', C.greyD, 0.8),
    ],
  },
  penguin: {
    box: [20, 24],
    s: [
      pa('M10 1.4c4.6 0 7.2 4.4 7.2 11.4S14.2 22.6 10 22.6 2.8 19.8 2.8 12.8 5.4 1.4 10 1.4z', C.black),
      pa('M10 7.4c2.8 0 4.4 2.4 4.4 7S12.4 21 10 21s-4.4-2.2-4.4-6.6 1.6-7 4.4-7z', C.white),
      ...eyes(7.8, 12.2, 7.2, 1.5),
      po('10,9.4 7.6,11.6 12.4,11.6', C.orange),
      pa('M3.4 21.6c1.6 0 2.8.6 3.4 1.8H1.2c0-1 .8-1.8 2.2-1.8z', C.orange, { sw: 0.7 }),
      pa('M16.6 21.6c-1.6 0-2.8.6-3.4 1.8h5.6c0-1-.8-1.8-2.2-1.8z', C.orange, { sw: 0.7 }),
    ],
  },
  whale: {
    box: [26, 20],
    s: [
      ln('M8 3.6V1.2M6 4.2 4.4 2.4M10 4.2l1.6-1.8', C.cyan, 1.1),
      pa('M3 11.6C3 7.4 7.4 5 12.4 5c5.4 0 9 2.8 9 6.6 0 3.8-3.6 6.4-9 6.4-5 0-9.4-2.4-9.4-6.4z', C.blue),
      po('20.6,8 25.4,4.6 24.6,11.6 25.4,18 20.6,15', C.blueD),
      pa('M4.6 14.6c3.4 2.6 11.4 2.8 15.2.6-1.6 2.2-5 3.2-8.4 3.2-3 0-5.6-1-6.8-3.8z', C.white, { sw: 0.7 }),
      ...beads(7.2, 7.2, 10.6, 1.1),
      ln('M5.4 13.4q2 1.4 4 0', INK, 0.8),
    ],
  },
  dolphin: {
    box: [26, 20],
    s: [
      pa('M2.4 13.4C4.4 7 10.4 3.4 17 3.4c1.6 3.2 1 7-1.6 9.6-2.8 2.8-8.4 4.6-13 .4z', C.blue),
      po('11.6,4.2 13.4,0.6 16.2,3.8', C.blueD),
      po('17.4,12.4 23.6,11 21.4,15.6 23.4,19 17,16.6', C.blueD),
      pa('M4 13.8c3.6 3 8.4 1.8 11.2-.4-2 3-8 4.4-11.2.4z', C.white, { sw: 0.7 }),
      pa('M2.4 13.4c-1.2-.4-2-1-2-1 1-.6 2.2-1 2.2-1z', C.blue, { sw: 0.7 }),
      ...beads(6, 6, 10.4, 1),
      ln('M3 12.4q1.6 1.4 3.4.6', INK, 0.8),
    ],
  },
  turtle: {
    box: [24, 18],
    s: [
      rc(3.4, 11.4, 3.4, 4.4, C.greenD, 1.6),
      rc(13.4, 11.4, 3.4, 4.4, C.greenD, 1.6),
      pa('M3 11.4C3 6.6 6.4 3.6 11 3.6s8 3 8 7.8z', C.greenD),
      pa('M4.8 11C5 7.6 7.6 5.4 11 5.4s6.2 2.2 6.4 5.6z', C.green, { sw: 0.7 }),
      ln('M11 5.4V11M7.4 6.6 9 10.4M14.6 6.6 13 10.4', C.greenD, 0.7),
      ci(20.4, 9, 3, C.lime),
      ...beads(20, 21.8, 8.2, 0.8),
      ln('M19.6 10.4q1.4 1 2.6 0', INK, 0.7),
    ],
  },

  seahorse: {
    box: [18, 24],
    s: [
      pa('M11.4 2.4c2.6 1 3.6 3.4 3.4 6-.2 2.6-2 4-3.4 5.4-1.4 1.4-2.4 2.6-2.4 4.4 0 1.6 1 2.6 2.4 3.4-1.6 1.6-4 2-5.4 1-1.6-1.2-1.6-3.6-.6-5.6 1-2 3-3.4 4-5 1-1.6 1.2-3.6.2-4.8-1-1.2-3-1.4-4.6-.4C5.4 4 7.4 2 9.4 2c.8 0 1.4.2 2 .4z', C.yellow),
      po('11.4,2.4 7.6,0.6 8.6,4.4', C.yellowD),
      pa('M13 9.4c2 .6 3 2.4 2.6 4.4-1.8-.2-3-1.6-2.6-4.4z', C.yellowD, { sw: 0.7 }),
      ln('M12.4 5.4 15.4 4.4M13 8l2.8-.6', C.yellowD, 0.8),
      dot(10.4, 5.6, 1, INK),
      dot(10.1, 5.3, 0.35, C.white),
      pa('M5.4 4.4C4 4.4 3 5 2.6 5.6c1 .8 2 1 3.2.8z', C.yellowD, { sw: 0.7 }),
    ],
  },
  jellyfish: {
    box: [20, 24],
    s: [
      pa('M1.6 11.6C1.6 5.8 5.4 2.4 10 2.4s8.4 3.4 8.4 9.2z', C.cyanD),
      pa('M3.6 10.6C4 6.6 6.6 4.4 10 4.4', C.white, { sw: 0.8, op: 0.8 }),
      ln('M4.6 11.8c0 4-1.6 5.4-1.6 9.4M8.4 11.8c0 4.6-1.4 6.4-1.4 10.4M11.6 11.8c0 4.6 1.4 6.4 1.4 10.4M15.4 11.8c0 4-.4 5.4.6 9.4', C.cyanD, 1.1),
      ...beads(7.6, 12.4, 8.4, 1),
      smile(10, 9.8, 1.6, 0.8),
    ],
  },
  crab: {
    box: [24, 18],
    s: [
      ln('M4.6 13.4 1.4 16.6M19.4 13.4l3.2 3.2M6.4 14.4 4 17.4M17.6 14.4 20 17.4', C.redD, 1.1),
      pa('M2.8 7.6C4.6 5.4 7 6.4 7 6.4L4.6 9.8z', C.red),
      pa('M21.2 7.6C19.4 5.4 17 6.4 17 6.4l2.4 3.4z', C.red),
      el(12, 11, 7.6, 4.6, C.red),
      ...eyes(9.6, 14.4, 8.4, 1.6),
      ln('M9.6 6.8v1.4M14.4 6.8v1.4', C.redD, 0.9),
      smile(12, 11.8, 2.2, 0.9),
    ],
  },
  starfish: {
    box: [24, 24],
    s: [
      po('12,1.4 15.4,8.8 23.4,9.6 17.4,15 19.2,22.8 12,18.8 4.8,22.8 6.6,15 0.6,9.6 8.6,8.8', C.orange),
      ...beads(10, 14, 11.6, 1.1),
      smile(12, 13.6, 1.8, 0.9),
      dot(7.6, 15.6, 0.8, C.orangeD),
      dot(16.4, 15.6, 0.8, C.orangeD),
    ],
  },
  octopus: {
    box: [24, 24],
    s: [
      pa('M3.4 13.6C3.4 7.4 7.2 3.4 12 3.4s8.6 4 8.6 10.2z', C.purple),
      ln('M4.6 14c-1.6 3-1 6.4 1 7.8M8.4 14.6c-1 3.4-.6 6.6.6 8.2M15.6 14.6c1 3.4.6 6.6-.6 8.2M19.4 14c1.6 3 1 6.4-1 7.8M12 15c0 4 0 5.6.6 8', C.purpleD, 1.4),
      ...eyes(9.4, 14.6, 9.6, 1.8),
      smile(12, 13.4, 1.8, 0.9),
      dot(6.4, 11.6, 1.2, C.pink),
      dot(17.6, 11.6, 1.2, C.pink),
    ],
  },
  snail: {
    box: [24, 18],
    s: [
      pa('M2 15.4c0-1 1-1.6 2.6-1.6h12.8v2.4H3.6c-1 0-1.6-.4-1.6-.8z', C.lime),
      ci(6, 9.4, 2.8, C.lime),
      ln('M5 7 3.8 4M7.4 7 8.8 4.2', C.greenD, 0.9),
      dot(3.6, 3.4, 1, C.greenD),
      dot(9, 3.6, 1, C.greenD),
      ...beads(5.2, 7.2, 9.2, 0.8),
      ci(15, 9.6, 6.2, C.brown),
      pa('M15 4.4c2.8 0 5 2.4 5 5.2s-2.2 4.8-4.6 4.8c-2.2 0-4-1.6-4-3.6 0-1.8 1.4-3.2 3.2-3.2 1.6 0 2.6 1 2.6 2.2 0 1-.8 1.6-1.6 1.6', C.tan, { sw: 0.8 }),
    ],
  },

  // ---- garden --------------------------------------------------------------
  ladybug: {
    box: [22, 20],
    s: [
      ln('M8 5.4 6.4 2.2M13.6 5.4 15.2 2.2', INK, 0.9),
      dot(6, 1.8, 1, INK),
      dot(15.6, 1.8, 1, INK),
      el(11, 12, 8.6, 7, C.red),
      pa('M2.4 12C2.4 7.6 6.2 5 11 5v14c-4.8 0-8.6-2.6-8.6-7z', C.red, { s: null }),
      ci(11, 7.4, 3.4, C.black),
      ln('M11 9.4v9.6', INK, 1),
      dot(7, 11, 1.5, C.black),
      dot(15, 11, 1.5, C.black),
      dot(7.8, 15.4, 1.3, C.black),
      dot(14.2, 15.4, 1.3, C.black),
      dot(10, 6.8, 0.8, C.white),
      dot(12.4, 6.8, 0.8, C.white),
    ],
  },
  bee: {
    box: [24, 18],
    s: [
      el(8, 5.6, 4.4, 3, C.white, { op: 0.9, rot: -20, sw: 0.7 }),
      el(14.6, 5.6, 4.4, 3, C.white, { op: 0.9, rot: 20, sw: 0.7 }),
      el(12, 11.4, 7.6, 5.2, C.yellow),
      pa('M9 6.8c1.4 1 1.4 8.4 0 9.6-1-.8-1.8-2.4-1.8-4.8S8 7.6 9 6.8z', C.black, { s: null }),
      pa('M14.6 7.2c1 1 1.6 2.6 1.6 4.4s-.6 3.6-1.6 4.6c-1.4-1.2-1.4-7.8 0-9z', C.black, { s: null }),
      el(12, 11.4, 7.6, 5.2, 'none', { s: INK }),
      ...beads(5.6, 5.6, 10, 1),
      ln('M4.6 8.6 2.8 6.4M6.6 8 6 5.4', INK, 0.8),
    ],
  },
  butterfly: {
    box: [24, 22],
    s: [
      pa('M11.4 10.6C8.6 5.6 4.6 3.4 2.4 5.2c-2 1.6-1 6 2 8z', C.pink),
      pa('M12.6 10.6c2.8-5 6.8-7.2 9-5.4 2 1.6 1 6-2 8z', C.pink),
      pa('M11.4 11.4c-2.4 3.4-5.4 5.4-7.4 4.4-1.8-1-1.4-3.8.8-6z', C.purple),
      pa('M12.6 11.4c2.4 3.4 5.4 5.4 7.4 4.4 1.8-1 1.4-3.8-.8-6z', C.purple),
      rc(11, 6.4, 2, 13.4, C.brownD, 1),
      ln('M11.4 6.4 9.4 2.6M12.6 6.4l2 -3.8', INK, 0.8),
      dot(9, 2.2, 0.9, INK),
      dot(15, 2.2, 0.9, INK),
      dot(6.6, 7.4, 1.1, C.white),
      dot(17.4, 7.4, 1.1, C.white),
    ],
  },
  flower: {
    box: [22, 24],
    s: [
      ln('M11 22.6V11', C.greenD, 1.6),
      pa('M11 17.4c-3.4 0-5-1.6-5.4-3.6 2.6-.6 4.6.8 5.4 3.6z', C.greenD, { sw: 0.7 }),
      pa('M11 14.6c3.4 0 5-1.6 5.4-3.6-2.6-.6-4.6.8-5.4 3.6z', C.greenD, { sw: 0.7 }),
      ci(11, 3.6, 3.2, C.pink),
      ci(5.4, 7.4, 3.2, C.pink),
      ci(16.6, 7.4, 3.2, C.pink),
      ci(7.6, 13, 3.2, C.pink),
      ci(14.4, 13, 3.2, C.pink),
      ci(11, 8.6, 3.4, C.yellow),
      dot(10, 7.6, 0.9, C.yellowD),
      dot(12.2, 9.4, 0.9, C.yellowD),
    ],
  },
  tulip: {
    box: [20, 24],
    s: [
      ln('M10 23V11.4', C.greenD, 1.6),
      pa('M10 19c-3.6 0-5.6-2-6-4.4 3-.6 5.2 1.2 6 4.4z', C.greenD, { sw: 0.7 }),
      pa('M10 16c3.6 0 5.6-2 6-4.4-3-.6-5.2 1.2-6 4.4z', C.greenD, { sw: 0.7 }),
      pa('M3.6 5.4C3.6 3 5 1.4 5 1.4l2.2 3.4L10 1.2l2.8 3.6L15 1.4s1.4 1.6 1.4 4c0 4-2.4 7-6.4 7s-6.4-3-6.4-7z', C.red),
      ln('M10 5.6v6.6', C.redD, 0.8),
    ],
  },
  lily: {
    box: [24, 14],
    s: [
      pa('M12 1.4c5.8 0 10.4 2.6 10.4 5.8S17.8 13 12 13 1.6 10.4 1.6 7.2 6.2 1.4 12 1.4z', C.green),
      pa('M12 7.2 20.4 4', C.green, { s: null }),
      ln('M12 7.2 21.4 5.2M12 7.2 21 10.4', INK, 0.8),
      dot(8, 5.4, 1.4, C.lime),
      dot(15.4, 9, 1.2, C.lime),
    ],
  },
  leaf: {
    box: [24, 24],
    s: [
      pa('M3 21C3 11 9.4 3 21.4 2.6 21.8 14.6 13.4 21 3 21z', C.green),
      ln('M3.6 20.6C8 15.4 14.4 8.6 20.6 3.4', C.greenD, 1),
      ln('M8.4 16.6c1.6-1.4 2-3.6 2-5.6M13.4 11.6c1.6-1.4 2.4-3.4 2.6-5.6M6 14.4c-.6-1.6-1-3-1-4.6', C.greenD, 0.8),
    ],
  },
  mushroom: {
    box: [22, 22],
    s: [
      rc(7.4, 11, 7.2, 10, C.cream, 2.6),
      pa('M1.6 11.6C1.6 5.6 5.8 2 11 2s9.4 3.6 9.4 9.6z', C.red),
      dot(6, 7.6, 1.8, C.white),
      dot(14.8, 6.6, 1.5, C.white),
      dot(11, 9.6, 1.3, C.white),
      ln('M9 14.6q2 1.4 4 0', C.tan, 0.8),
    ],
  },
  cactus: {
    box: [22, 24],
    s: [
      rc(7.4, 2.4, 7.2, 17, C.green, 3.4),
      pa('M7.6 9.4c-2.4 0-4-1.4-4-3.6V5c-2 0-3.2 1.6-3.2 3.6 0 2.6 2.4 4.4 7.2 4.4z', C.green),
      pa('M14.4 13c2.4 0 4-1.4 4-3.6v-.8c2 0 3.2 1.6 3.2 3.6 0 2.6-2.4 4.4-7.2 4.4z', C.green),
      pa('M4.6 19.4h12.8c.6 0 1 .8 1 2.2 0 1.4-.4 2-1 2H4.6c-.6 0-1-.6-1-2 0-1.4.4-2.2 1-2.2z', C.orangeD),
      ln('M11 4.6v12M5.6 7v2.4M16.4 10.4v2.4', C.greenD, 0.8),
    ],
  },
  tree: {
    box: [24, 24],
    s: [
      rc(9.6, 13.4, 4.8, 10.2, C.brown, 1.6),
      ci(12, 9, 8.4, C.green),
      ci(5.4, 11.4, 4.6, C.green),
      ci(18.6, 11.4, 4.6, C.green),
      ci(12, 9, 8.4, 'none', { s: INK }),
      dot(9, 6.4, 1.6, C.lime),
      dot(15.4, 10.4, 1.4, C.lime),
      ln('M12 15v6', C.brownD, 0.8),
    ],
  },
  sun: {
    box: [24, 24],
    s: [
      ln('M12 1.4v3.2M12 19.4v3.2M1.4 12h3.2M19.4 12h3.2M4.4 4.4 6.8 6.8M17.2 17.2l2.4 2.4M19.6 4.4 17.2 6.8M6.8 17.2l-2.4 2.4', C.yellowD, 1.6),
      ci(12, 12, 7, C.yellow),
      ...beads(9.8, 14.2, 11, 1.1),
      smile(12, 13.4, 2.2, 1),
      dot(7.6, 13.6, 1.2, C.orange),
      dot(16.4, 13.6, 1.2, C.orange),
    ],
  },

  // ---- farm ---------------------------------------------------------------
  dog: {
    box: [24, 22],
    s: [
      ...legs(C.tan, 14.6, 6.6),
      ln('M20.4 11.4c2.6-.6 3-3 2-4.6', C.tan, 2.2),
      barrel(C.tan, 13.4, 11.4, 7.4, 5),
      ci(6, 7.6, 4.8, C.tan),
      pa('M2.4 4.4C1 5.6 1 9.4 2.6 10.6 4 9.6 4.2 5.4 2.4 4.4z', C.brown),
      pa('M9.6 4.4C11 5.6 11 9.4 9.4 10.6 8 9.6 7.8 5.4 9.6 4.4z', C.brown),
      ...beads(4.4, 7.6, 7, 1),
      dot(6, 9.8, 1.4, C.black),
      ln('M4.8 11.4q1.2 1 2.4 0', INK, 0.8),
    ],
  },
  cat: {
    box: [24, 22],
    s: [
      ...legs(C.orange, 15, 6.2),
      ln('M20 11.4c3-1 3.4-4.4 1.6-6', C.orange, 2.2),
      barrel(C.orange, 13.4, 11.6, 7.2, 4.8),
      ci(6.4, 7.6, 4.6, C.orange),
      po('2.6,3 2,7.4 5.6,5', C.orange),
      po('10.2,3 10.8,7.4 7.2,5', C.orange),
      ...beads(4.8, 8, 7, 1),
      dot(6.4, 9.4, 1.1, C.pink),
      ln('M5.2 10.6q1.2 1 2.4 0', INK, 0.8),
      ln('M3.4 9.4 1 8.8M3.4 10.4 1.2 10.8M9.4 9.4l2.4-.6M9.4 10.4l2.2.4', INK, 0.6),
    ],
  },
  pig: {
    box: [24, 20],
    s: [
      ...legs(C.pinkD, 13.6, 6),
      barrel(C.pink, 13.4, 10.6, 7.4, 5),
      ln('M20.6 7.4c1.6-.6 2-2 1.4-3', C.pink, 1.8),
      ci(6.4, 8, 4.6, C.pink),
      po('3,3.6 2.6,7.6 6,5.6', C.pink),
      po('9.8,3.6 10.2,7.6 6.8,5.6', C.pink),
      el(6.4, 10.4, 2.6, 1.8, C.pinkD),
      dot(5.6, 10.4, 0.6, C.redD),
      dot(7.2, 10.4, 0.6, C.redD),
      ...beads(4.8, 8, 7.4, 1),
    ],
  },
  sheep: {
    box: [24, 20],
    s: [
      ...legs(C.greyD, 13.4, 6.2, 2.2),
      ci(9, 9.6, 4.4, C.white),
      ci(14, 8.4, 4.6, C.white),
      ci(18, 10.6, 4, C.white),
      ci(12, 12.4, 4.6, C.white),
      ci(16, 13, 4, C.white),
      ci(6.2, 8.6, 3.4, C.greyD),
      pa('M3.4 6C2 6.4 1.6 8.2 2.6 9.2 3.8 9 4.4 7 3.4 6z', C.greyD, { sw: 0.7 }),
      ...beads(5, 7.4, 8.4, 0.9),
      ln('M5.2 10.4q1.2.8 2.2 0', INK, 0.7),
    ],
  },

  cow: {
    box: [24, 20],
    s: [
      ...legs(C.white, 13.6, 6.4),
      barrel(C.white, 13.8, 10.4, 7.2, 5),
      pa('M15.6 6.4c2.6.4 4 2.2 3.6 4.6-2.4.4-4.2-1.6-3.6-4.6z', C.black, { s: null }),
      pa('M10.4 11.4c1.8 0 2.8 1 2.8 2.2s-1.2 1.8-2.6 1.8-2.4-.8-2.4-1.8 1-2.2 2.2-2.2z', C.black, { s: null }),
      barrel('none', 13.8, 10.4, 7.2, 5),
      ci(6.6, 8.4, 4.4, C.white),
      po('3.2,3.4 3.6,6.8 6.2,5.4', C.white),
      po('10,3.4 9.6,6.8 7,5.4', C.white),
      pa('M4.2 4.6c.8-.6 1.6 0 1.6 1.2M9 4.6c-.8-.6-1.6 0-1.6 1.2', C.silver, { sw: 0.9, s: C.greyD }),
      el(6.6, 10.6, 2.8, 2, C.pink),
      dot(5.8, 10.6, 0.6, C.pinkD),
      dot(7.4, 10.6, 0.6, C.pinkD),
      ...beads(4.9, 8.2, 7.6, 0.9),
    ],
  },

  hen: {
    box: [22, 22],
    s: [
      ln('M8.4 18.4v3M12.6 18.4v3', C.orange, 1.3),
      el(12, 13.4, 6.6, 5.4, C.red),
      pa('M11.6 11.2c3.4-.4 5.6 1.2 5.8 3.2.2 2-1.6 3.2-3.6 2.8-2.2-.4-3.4-2.4-2.2-6z', C.redD, { sw: 0.7 }),
      ci(6.6, 7.6, 4, C.redD),
      pa('M4.4 2.6c.8.4 1.2 1.4 1.2 1.4s.8-1.2 1.8-1c1 .2 1.2 1.4 1 2-.4 1-1.6 1.6-3 1.4-1.4-.2-2.2-1.2-2.2-2.2 0-.8.4-1.6 1.2-1.6z', C.redD),
      po('2.8,7.4 0.4,8.4 2.8,9.4', C.yellow),
      pa('M5.6 10.8c-.4 1.2-1.2 1.8-2.2 1.6.2-1.2 1-1.8 2.2-1.6z', C.redD, { sw: 0.7 }),
      dot(6.2, 6.8, 1, INK),
      dot(5.9, 6.5, 0.35, C.white),
    ],
  },

  // ---- jungle -------------------------------------------------------------
  lion: {
    box: [24, 22],
    s: [
      ...legs(C.orangeD, 14.4, 6.6),
      ln('M20.6 12c2.6-1 3.4-3.4 2.4-5.4', C.orangeD, 1.8),
      dot(22.4, 5.4, 1.6, C.brownD),
      barrel(C.orange, 14, 11.6, 7, 4.8),
      ci(6.6, 8.4, 5.6, C.brownD),
      ci(6.6, 8.4, 4.2, C.yellowD),
      ...beads(5, 8.2, 7.8, 1),
      dot(6.6, 10, 1.2, C.brownD),
      ln('M5.4 11q1.2 1 2.4 0', INK, 0.8),
    ],
  },
  tiger: {
    box: [24, 22],
    s: [
      ...legs(C.orange, 14.6, 6.4),
      ln('M20.4 11.6c3-1 3.4-4 1.8-5.8', C.orange, 2),
      barrel(C.orange, 13.6, 11.6, 7.2, 4.8),
      ln('M11.4 7.4v3M14.6 7v3.4M17.6 7.8v3', INK, 1.1),
      ci(6.4, 8, 4.8, C.orange),
      po('2.8,3.4 2.4,7.4 5.8,5.4', C.orange),
      po('10,3.4 10.4,7.4 7,5.4', C.orange),
      ln('M4 4.8 4.6 6.6M8.8 4.8 8.2 6.6', INK, 0.8),
      ...beads(4.8, 8, 7.4, 1),
      dot(6.4, 9.6, 1.1, C.white),
      ln('M5.2 10.8q1.2 1 2.4 0', INK, 0.8),
    ],
  },
  fox: {
    box: [24, 22],
    s: [
      ...legs(C.orangeD, 14.6, 6.4, 2.4),
      pa('M19.4 11.4c3.4-.6 4.6-3.4 3.4-6-2.6.6-4.4 3-3.4 6z', C.orange),
      pa('M22 6.4c1-.2 1.4 1.4 1 2.6-1-.2-1.4-1.6-1-2.6z', C.white, { sw: 0.6 }),
      barrel(C.orange, 13.4, 11.6, 7, 4.6),
      ci(6.4, 8, 4.6, C.orange),
      po('2.6,2.8 2.2,7.2 5.8,5.2', C.orangeD),
      po('10.2,2.8 10.6,7.2 7,5.2', C.orangeD),
      pa('M6.4 8.6c2 0 3.4 1.4 3.4 1.4L6.4 12.4 3 10c0-.2 1.4-1.4 3.4-1.4z', C.white, { sw: 0.7 }),
      ...beads(4.8, 8, 7.4, 1),
      dot(6.4, 11.2, 1, C.black),
    ],
  },

  deer: {
    box: [22, 24],
    s: [
      ...legs(C.brown, 15.4, 7, 2.4),
      barrel(C.brown, 12.6, 13, 6.8, 4.8),
      dot(13, 11.8, 1.2, C.cream),
      dot(16, 14, 1.1, C.cream),
      dot(10.4, 14.4, 1, C.cream),
      ci(6, 8.4, 4.2, C.brown),
      ln('M4.4 5 3 1.4M3.6 3 1.2 2.4M7.6 5 9 1.4M8.4 3l2.4-.6', C.tan, 1.3),
      po('2.8,6 2.4,9.2 5.4,8', C.brown),
      po('9.2,6 9.6,9.2 6.6,8', C.brown),
      ...beads(4.6, 7.6, 8, 0.9),
      dot(6, 10.4, 1.1, INK),
      ln('M4.8 11.4q1.2 1 2.4 0', INK, 0.7),
    ],
  },

  skunk: {
    box: [24, 22],
    s: [
      ...legs(C.black, 14.6, 6, 2.2),
      pa('M18 13.4c5-1.4 6.4-7.4 4-11.4-4 2-5.6 7-4 11.4z', C.black),
      pa('M19.4 11.4c2.8-1.6 3.6-5.4 2.6-8.4', C.white, { sw: 2, s: C.white }),
      barrel(C.black, 12.6, 11.4, 6.8, 4.8),
      pa('M6.6 7.4c3.6 0 7 1.8 7 1.8s-3.4 2-7 2z', C.white, { s: null }),
      ln('M9.4 7v8.6', C.white, 2.2),
      ci(5.8, 9, 4, C.black),
      ln('M5.8 5.2v3.4', C.white, 1.6),
      ...beads(4.4, 7.2, 8.4, 0.9),
      dot(5.8, 10.6, 1, C.white),
      po('2.6,5 2.2,8.4 5,7.2', C.black),
    ],
  },


  zebra: {
    box: [24, 22],
    s: [
      ...legs(C.white, 14.6, 6.6, 2.4),
      rc(6.2, 15, 2.4, 5.4, C.black, 1, { s: null }),
      rc(14.8, 15, 2.4, 5.4, C.black, 1, { s: null }),
      barrel(C.white, 13.6, 11.4, 7.2, 4.8),
      pa('M10.6 7c1 2.8 1 6.2 0 8.8-1-.2-1.6-.6-1.8-1.3-.6-2.1-.6-4.1 0-6.2.2-.7.8-1.1 1.8-1.3z', C.black, { s: null }),
      pa('M14.4 6.8c1 2.9 1 6.4 0 9.2-1-.2-1.6-.6-1.8-1.3-.6-2.2-.6-4.4 0-6.6.2-.7.8-1.1 1.8-1.3z', C.black, { s: null }),
      pa('M18 7.8c.9 2.4.9 5.2 0 7.6-.9-.2-1.5-.6-1.6-1.2-.5-1.8-.5-3.4 0-5.2.1-.6.7-1 1.6-1.2z', C.black, { s: null }),
      barrel('none', 13.6, 11.4, 7.2, 4.8),
      ln('M20.4 8.4c2.6-.6 3.4 2.6 2.4 4.6', C.black, 1.4),
      ci(6.4, 8, 4.4, C.white),
      po('3.4,3.6 3,7 6,5.6', C.white),
      po('9.4,3.6 9.8,7 6.8,5.6', C.white),
      pa('M6.4 3.8c1 0 1.7 1.7 1.7 4.2S7.4 12.2 6.4 12.2 4.7 10.5 4.7 8s.7-4.2 1.7-4.2z', C.black, { s: null }),
      ci(6.4, 8, 4.4, 'none'),
      ...beads(4.8, 8, 8, 0.9),
      dot(6.4, 10.6, 1.1, INK),
    ],
  },
  giraffe: {
    box: [22, 24],
    s: [
      ...legs(C.yellowD, 15.4, 7.4, 2.4),
      barrel(C.yellow, 13, 13.4, 6.4, 4.4),
      dot(12, 12.4, 1.3, C.brown),
      dot(15.4, 14.4, 1.1, C.brown),
      ln('M7.4 13.4C6 9.4 6 6 6.4 4.4', C.yellow, 3.4),
      dot(6.6, 8.4, 1.1, C.brown),
      dot(7.2, 11.4, 1, C.brown),
      ci(5.6, 3.6, 3.2, C.yellow),
      ln('M4 1.4 3.4.2M7.2 1.4 7.6.2', C.brown, 1),
      ...beads(4.4, 6.8, 3.2, 0.8),
      dot(3.4, 4.6, 0.8, C.brownD),
    ],
  },

  elephant: {
    box: [24, 22],
    s: [
      ...legs(C.grey, 14.2, 7, 3.2),
      barrel(C.grey, 14.6, 11.4, 7, 5.4),
      ci(7.4, 9, 5.4, C.grey),
      el(3.4, 7.6, 3.4, 4, C.greyD),
      pa('M4.6 12.4c0 3-.6 5.4-.6 7.4 0 1.4.8 2.2 2 2.2s2-.8 2-2.2c0-1.6-.8-2.2-.8-3.8 0-1.4.6-2.2.6-3.6z', C.grey),
      ln('M4.8 15.4h2.6M5 18h2.2', C.greyD, 0.7),
      dot(7.4, 8, 1.2, INK),
      dot(7.05, 7.65, 0.4, C.white),
      po('21,9.4 23.4,8.4 21.6,12', C.grey),
    ],
  },
  hippo: {
    box: [24, 20],
    s: [
      ...legs(C.purpleD, 13.6, 5.8, 3),
      barrel(C.purple, 14, 10.6, 7.4, 5.2),
      el(6.6, 10.4, 5.4, 4.4, C.purple),
      el(6.6, 12.4, 4, 2.4, C.purpleD, { sw: 0.7 }),
      dot(5, 12, 0.7, C.purpleD),
      dot(8.2, 12, 0.7, C.purpleD),
      ...eyes(5.4, 9.4, 7.4, 1.4),
      ci(3.4, 6, 1.6, C.purple),
      ci(10.6, 5.6, 1.6, C.purple),
    ],
  },
  croc: {
    box: [26, 18],
    s: [
      ...legs(C.greenD, 11.4, 5, 2.6),
      el(15.4, 9.4, 8.6, 4, C.green),
      po('23,6.6 25.6,3.4 24.4,10', C.greenD),
      pa('M1.4 9.4c0-1.6 1.6-2.6 4.4-2.6h7.6c2 0 3.4 1 3.4 2.6s-1.4 2.6-3.4 2.6H5.8c-2.8 0-4.4-1-4.4-2.6z', C.green),
      ln('M3 10.4h12.4', INK, 0.8),
      po('4,9.6 5,11.2 6,9.6', C.white, { sw: 0.4 }),
      po('7,9.6 8,11.2 9,9.6', C.white, { sw: 0.4 }),
      ...beads(6.4, 10, 6.4, 0.9),
      dot(13.6, 6.4, 1.1, C.lime),
      dot(17.4, 6.6, 1.1, C.lime),
    ],
  },
  panda: {
    box: [22, 22],
    s: [
      ci(5.4, 5.4, 3.2, C.black),
      ci(16.6, 5.4, 3.2, C.black),
      ci(11, 11.4, 9, C.white),
      el(7.2, 10, 2.8, 3.2, C.black, { s: null, rot: -14 }),
      el(14.8, 10, 2.8, 3.2, C.black, { s: null, rot: 14 }),
      ...eye(7.2, 10, 1.4),
      ...eye(14.8, 10, 1.4),
      el(11, 14, 2.4, 1.8, C.black),
      smile(11, 15.8, 2, 0.9),
    ],
  },
  koala: {
    box: [22, 22],
    s: [
      ci(4.4, 6.4, 3.8, C.grey),
      ci(17.6, 6.4, 3.8, C.grey),
      dot(4.4, 6.4, 2.2, C.pink),
      dot(17.6, 6.4, 2.2, C.pink),
      ci(11, 12, 8.4, C.grey),
      ...eyes(7.8, 14.2, 10.6, 1.5),
      el(11, 14.6, 2.4, 3, C.greyD),
      smile(11, 17.6, 1.8, 0.8),
    ],
  },
  hamster: {
    box: [22, 20],
    s: [
      ci(5, 5.4, 2.8, C.brown),
      ci(17, 5.4, 2.8, C.brown),
      el(11, 11.4, 8.6, 7.4, C.tan),
      el(11, 13.4, 5, 4.4, C.cream, { s: null }),
      ...beads(8, 14, 9.4, 1.1),
      dot(11, 12.4, 1, C.pinkD),
      ln('M8.8 14q2.2 1.6 4.4 0', INK, 0.8),
      ln('M4.4 12.4 1.6 11.6M4.4 13.6 1.8 14.4M17.6 12.4l2.8-.8M17.6 13.6l2.6.8', INK, 0.6),
    ],
  },
  rabbit: {
    box: [22, 24],
    s: [
      el(7.6, 5.6, 2.2, 5, C.white, { rot: -12 }),
      el(14.4, 5.6, 2.2, 5, C.white, { rot: 12 }),
      dot(7.6, 5.8, 1.1, C.pink),
      dot(14.4, 5.8, 1.1, C.pink),
      el(11, 17, 6.6, 5.8, C.white),
      ci(11, 12.4, 4.6, C.white),
      ...beads(9.2, 12.8, 11.6, 1),
      dot(11, 13.6, 1, C.pink),
      ln('M9.6 14.6q1.4 1 2.8 0', INK, 0.7),
      ci(18.4, 18.4, 2.4, C.white),
    ],
  },

  chick: {
    box: [20, 20],
    s: [
      el(10, 13.6, 6.4, 5.4, C.yellow),
      pa('M14.4 11.4c1.8.4 2.8 1.8 2.8 1.8s-1.4 1.4-3 1.2z', C.yellowD, { sw: 0.7 }),
      ci(9.6, 6.6, 4.4, C.yellow),
      po('5.4,6.4 1.8,7.6 5.4,8.8', C.orange),
      ln('M9.6 1.6v1.6M8 2.2l.6 1.4M11.2 2.2l-.6 1.4', C.yellowD, 0.9),
      dot(8.6, 5.8, 1.1, INK),
      dot(8.25, 5.45, 0.4, C.white),
      ln('M8.4 18.6v1.2M11.6 18.6v1.2', C.orange, 1.2),
    ],
  },
  owl: {
    box: [22, 22],
    s: [
      el(11, 12.4, 8, 9.2, C.brown),
      pa('M3.4 7.4C3 4.4 4 2.4 4 2.4s2.6 1 4 2.6zM18.6 7.4c.4-3-.6-5-.6-5s-2.6 1-4 2.6z', C.brown, { sw: 0.8 }),
      ci(7.8, 9.4, 3.4, C.cream),
      ci(14.2, 9.4, 3.4, C.cream),
      ...eye(7.8, 9.4, 2),
      ...eye(14.2, 9.4, 2),
      po('11,11.4 9.2,13.6 12.8,13.6', C.orange),
      pa('M11 15.4c2.8 0 4.6 1.4 4.6 1.4M11 18c2.4 0 4-1 4-1', C.brownD, { sw: 0.7, s: C.brownD }),
      ln('M8.6 21.4v1M13.4 21.4v1', C.orange, 1.1),
    ],
  },
  parrot: {
    box: [20, 24],
    s: [
      pa('M10 2.4c4 0 7 3 7 7.4 0 6-3.4 12.6-7 12.6S3 15.8 3 9.8C3 5.4 6 2.4 10 2.4z', C.green),
      pa('M12 8.4c2.6 0 4.4 2.4 4.4 6 0 3.4-1.6 6.4-3.4 7.4 1-3.4 1.4-9.4-1-13.4z', C.greenD, { sw: 0.7 }),
      pa('M10 19c1.6 0 3 1.4 3 3H7c0-1.6 1.4-3 3-3z', C.red, { sw: 0.7 }),
      ...eye(8.4, 7.4, 1.6),
      pa('M6.4 9.4c-2.4.4-3.6 2-3.6 2s1.6 1.6 3.8 1.4z', C.yellow),
      ln('M8.6 11.4v1', C.yellowD, 0.7),
      dot(13.4, 4.4, 1.3, C.yellow),
    ],
  },
  dino: {
    box: [26, 22],
    s: [
      ...legs(C.greenD, 13.4, 7, 3),
      pa('M1.4 13.4C1.4 10 4 7.6 8 7.6h6.4c3.6 0 6 2 6 5 0 3.6-3 5.6-7.6 5.6H7.4c-3.6 0-6-2-6-4.8z', C.green),
      pa('M19.4 9.4c3.4-1.6 5.6-5 5.6-5 .6 3.6-1 7.4-3.6 9z', C.greenD),
      ci(6.4, 6.4, 4.4, C.green),
      po('4.4,2.4 5.4,0.4 6.4,2.4 7.4,0.6 8.4,2.6', C.greenD, { sw: 0.7 }),
      ...beads(5, 5.6, 5.6, 1),
      ln('M4.4 8.4q2 1.4 4 .4', INK, 0.8),
      dot(11, 11.4, 1.3, C.lime),
      dot(15.4, 13.4, 1.1, C.lime),
    ],
  },
}
