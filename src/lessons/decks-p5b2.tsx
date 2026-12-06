import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AskAbout, type AskQ } from './b1b'
import { opts } from './p3'
import { GridComplete, ProtractorSvg } from './p4b'
import { AngleLab, Fig, QuadLab, TearCorners, TriLab, angleSpec, quadPts, quadSpec, toward, type FigSpec, type P } from './p5g'
import { CeilingFan, Gable, GiveWay, Hanger, IroningBoard, Kite, Railing, Scissors, TrussBridge, Turbine, YellowBox } from './around5'

/**
 * Primary Mathematics Textbook 5B, chapters 10 to 12: Angles, Properties of
 * Triangles, and Properties of Parallelogram, Rhombus and Trapezium. Every
 * figure is drawn from the book's angles, so what you see is to scale.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: ReactNode) => <div className="lx-eq">{text}</div>
const w = (ask: ReactNode, answer: string | number, ...wrong: (string | number)[]): AskQ => ({ ask, options: opts(answer, ...wrong), answer })
const fig = (spec: FigSpec, size = 15) => <Fig spec={spec} size={size * 1.5} />

/** Where a ray from p (degrees anticlockwise from east) meets a ray from q. */
function meet(p: P, d1: number, q: P, d2: number): P {
  const u: P = [Math.cos((d1 * Math.PI) / 180), -Math.sin((d1 * Math.PI) / 180)]
  const v: P = [Math.cos((d2 * Math.PI) / 180), -Math.sin((d2 * Math.PI) / 180)]
  const cr = (a: P, b: P) => a[0] * b[1] - a[1] * b[0]
  const qp: P = [q[0] - p[0], q[1] - p[1]]
  const t = cr(qp, v) / cr(u, v)
  return [p[0] + t * u[0], p[1] + t * u[1]]
}

/** Move a list of points so the figure starts at (pad, pad), and give its size. */
function fit(pts: P[], pad = 1): { at: (p: P) => P; w: number; h: number } {
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  const x0 = Math.min(...xs) - pad
  const y0 = Math.min(...ys) - pad
  return { at: (p) => [p[0] - x0, p[1] - y0], w: Math.max(...xs) - x0 + pad, h: Math.max(...ys) - y0 + pad }
}

type Corner = { text?: string; right?: boolean; colour?: string }

/**
 * A triangle drawn from two of its angles: base corners first, top corner last.
 * Corner labels are arcs; `right` draws the square mark; `ticks` marks equal sides.
 */
function tri(a: number, b: number, o: { names?: [string, string, string]; L?: number; at?: [Corner?, Corner?, Corner?]; ticks?: [number, number][]; fill?: string; extra?: (at: (p: P) => P, pts: [P, P, P]) => Partial<FigSpec> } = {}): FigSpec {
  const L = o.L ?? 10
  const A: P = [0, 0]
  const B: P = [L, 0]
  const C = meet(A, a, B, 180 - b)
  const f = fit([A, B, C])
  const pts = [A, B, C].map(f.at) as [P, P, P]
  const [pa, pb, pc] = pts
  const nb = [[pb, pc], [pc, pa], [pa, pb]] as [P, P][]
  const corners = o.at ?? []
  const arcs: NonNullable<FigSpec['arcs']> = []
  const rights: NonNullable<FigSpec['rights']> = []
  corners.forEach((c, i) => {
    if (!c) return
    if (c.right) rights.push({ at: pts[i], a: nb[i][0], b: nb[i][1] })
    else arcs.push({ at: pts[i], a: nb[i][0], b: nb[i][1], text: c.text, colour: c.colour, r: 1.1 })
  })
  const ex = o.extra?.(f.at, pts) ?? {}
  return {
    w: f.w,
    h: f.h,
    polys: [{ pts, fill: o.fill ?? '#ffe9b8' }, ...(ex.polys ?? [])],
    arcs: [...arcs, ...(ex.arcs ?? [])],
    rights: [...rights, ...(ex.rights ?? [])],
    marks: [...(o.ticks ?? []).map(([i, j]) => ({ a: pts[i], b: pts[j], ticks: 1 })), ...(ex.marks ?? [])],
    pts: [...(o.names ?? ['A', 'B', 'C']).map((n, i) => ({ at: pts[i], name: n })), ...(ex.pts ?? [])],
    segs: ex.segs,
    dims: ex.dims,
    texts: ex.texts,
  }
}

/** A labelled arc for angleSpec. */
const arc = (from: number, to: number, text: string, big?: boolean) => ({ from, to, text, big })

// ===========================================================================
// Chapter 10: Angles
// ===========================================================================

export const P5_CHAPTERS_B2: Chapter[] = [
  chapter(10, 'Angles', 'pp. 69–82', [
    ['opener', 'Chapter Opener', 'p. 69'],
    ['line', 'Angles on a Straight Line', 'pp. 70–72'],
    ['vert', 'Vertically Opposite Angles', 'pp. 73–75'],
    ['point', 'Angles at a Point', 'pp. 76–78'],
    ['unknown', 'Finding Unknown Angles', 'pp. 79–80'],
    ['around', 'Mathematics Around Us', 'p. 81'],
    ['think', 'Thinking Aloud', 'p. 81'],
    ['learnt', 'What Have I Learnt?', 'p. 82'],
  ], '5B'),
  chapter(11, 'Properties of Triangles', 'pp. 83–106', [
    ['opener', 'Chapter Opener', 'p. 83'],
    ['types', 'Types of Triangles', 'pp. 84–89'],
    ['sum', 'Angle Sum of a Triangle', 'pp. 90–93'],
    ['unknown', 'Finding Unknown Angles', 'pp. 94–97'],
    ['draw', 'Drawing Triangles', 'pp. 98–103'],
    ['around', 'Mathematics Around Us', 'p. 104'],
    ['think', 'Thinking Aloud', 'p. 104'],
    ['learnt', 'What Have I Learnt?', 'pp. 105–106'],
  ], '5B'),
  chapter(12, 'Properties of Parallelogram, Rhombus and Trapezium', 'pp. 107–130', [
    ['opener', 'Chapter Opener', 'p. 107'],
    ['para', 'Properties of Parallelogram', 'pp. 108–111'],
    ['rhombus', 'Properties of Rhombus', 'pp. 112–114'],
    ['trap', 'Properties of Trapezium', 'pp. 115–116'],
    ['unknown', 'Finding Unknown Angles', 'pp. 117–120'],
    ['draw', 'Drawing 4-sided Figures', 'pp. 121–127'],
    ['around', 'Mathematics Around Us', 'p. 128'],
    ['think', 'Thinking Aloud', 'p. 129'],
    ['learnt', 'What Have I Learnt?', 'pp. 129–130'],
  ], '5B'),
]

const [C10, C11, C12] = P5_CHAPTERS_B2

/** Angles on a straight line: rays at the given directions, the line from 0° to 180°. */
const onLine = (rays: number[], arcs: ReturnType<typeof arc>[], names: string[], o = 'O') => angleSpec({ rays, arcs, names, o, h: 7, at: [6, 5.8] })

const LINE_RIGHT = angleSpec({ rays: [0, 90, 180], names: ['B', 'C', 'A'], rights: [[0, 1], [1, 2]], h: 7, at: [6, 5.8] })
const LINE_JK = onLine([0, 80, 180], [arc(0, 1, '80°'), arc(1, 2, '100°')], ['K', 'L', 'J'])
const LINE_PQR = onLine([0, 48, 138, 180], [arc(0, 1, 'r'), arc(1, 2, 'p'), arc(2, 3, 'q')], ['Y', '', '', 'X'], '')
const LINE_K = onLine([0, 15, 36, 180], [arc(0, 1, '15°'), arc(1, 2, 'k'), arc(2, 3, '144°')], ['V', '', '', 'U'], '')
const LINE_C = onLine([0, 33, 134, 180], [arc(0, 1, '33°'), arc(1, 2, 'c'), arc(2, 3, '46°')], ['D', '', '', 'E'], '')

const CROSS_RIGHT = angleSpec({ rays: [0, 90, 180, 270], names: ['B', 'A', 'D', 'C'], rights: [[0, 1], [1, 2], [2, 3], [3, 0]] })
const CROSS_EF = angleSpec({ rays: [25, 140, 205, 320], arcs: [arc(0, 1, '115°'), arc(1, 2, '65°'), arc(2, 3, '?'), arc(3, 0, '?')], names: ['H', 'E', 'G', 'F'] })
const CROSS_AOD = angleSpec({ rays: [0, 47, 107, 180, 287], arcs: [arc(0, 1, '47°'), arc(1, 2, '60°'), arc(3, 4, '?')], names: ['B', '', 'C', 'A', 'D'] })
const CROSS_KL = angleSpec({ rays: [0, 53, 180, 233], arcs: [arc(0, 1, '53°'), arc(1, 2, 'a'), arc(2, 3, 'b'), arc(3, 0, 'c')], names: ['L', 'N', 'K', 'M'] })

const POINT_RIGHT = angleSpec({ rays: [0, 90, 180, 270], names: ['B', 'C', 'A', 'D'], rights: [[0, 1], [1, 2], [2, 3], [3, 0]] })
const POINT_ABCD = angleSpec({ rays: [0, 60, 130, 260], arcs: [arc(0, 1, '60°'), arc(1, 2, '70°'), arc(2, 3, '130°'), arc(3, 0, '100°')] })
const POINT_H = angleSpec({ rays: [0, 90, 200], arcs: [arc(1, 2, '110°'), arc(2, 0, 'h')], rights: [[0, 1]], o: '' })
const POINT_X = angleSpec({ rays: [0, 25, 47], arcs: [arc(0, 1, '25°'), arc(1, 2, 'x'), arc(2, 0, '313°', true)], o: '' })
const POINT_K = angleSpec({ rays: [0, 90, 180, 260, 310], arcs: [arc(2, 3, '80°'), arc(3, 4, 'k'), arc(4, 0, '50°')], rights: [[0, 1], [1, 2]], o: '' })

const UNK_Q = angleSpec({ rays: [0, 63, 108, 152, 180, 243, 332], arcs: [arc(0, 1, '63°'), arc(1, 2, '45°'), arc(2, 3, 'q'), arc(6, 0, '28°')], names: ['B', 'D', '', 'E', 'A', 'C', 'F'] })
const UNK_VOZ = angleSpec({ rays: [0, 72, 180, 252, 295], arcs: [arc(2, 3, '72°'), arc(4, 0, '65°'), arc(4, 1, '?')], names: ['X', 'Z', 'W', 'Y', 'V'] })
const UNK_KOL = angleSpec({ rays: [0, 155, 180, 270, 335], arcs: [arc(1, 3, '115°'), arc(0, 1, '?')], rights: [[2, 3]], names: ['L', 'K', 'J', 'N', 'M'] })
const UNK_YZ = angleSpec({ rays: [0, 22, 110, 180, 290], arcs: [arc(0, 1, '22°'), arc(1, 2, 'z'), arc(2, 3, 'y'), arc(3, 4, '110°')], names: ['M', '', 'P', 'L', 'Q'] })

const c10: Deck[] = [
  section(C10, 'opener', 'A protractor, a yellow box junction and three angles on a straight line: angles have rules we can use.', { scene: 'rail', sprites: ['car'] }, [
    s('junction', 'Angles on the road', 'TB 5B p. 69', () => (
      <Story
        scene="rail"
        cast={[{ who: 'bolt', x: 14 }, { who: 'pip', x: 82, flip: true }]}
        lines={[
          { who: 'bolt', text: 'This tool is a *protractor*. It measures angles in *degrees*.', show: <svg viewBox="-160 -160 320 170" style={{ width: "16em" }}><ProtractorSvg /></svg> },
          { who: 'pip', text: 'Look at the *yellow box junction*. Where the lines cross, there are angles everywhere.', show: <YellowBox /> },
          { who: 'bolt', text: 'These *3 marked angles* sit on a straight line. Together they make *180°*.', show: fig(onLine([0, 50, 120, 180], [arc(0, 1, '50°'), arc(1, 2, '70°'), arc(2, 3, '60°')], ['', '', '', ''], ''), 14) },
          { who: 'pip', text: 'So if I know two of them, I can *find the third without measuring*!', show: eq('50° + 70° + 60° = 180°') },
        ]}
      />
    )),
  ], 10),
  section(C10, 'line', 'Angles on a straight line add up to 180°.', { scene: 'paper', sprites: ['pencil'] }, [
    s('recap', 'Recap: measuring angles', 'TB 5B p. 70', () => <AskAbout tag="recap" scene="paper" intro="A right angle is 90°." visual={(qi) => fig(qi === 0 ? angleSpec({ rays: [0, 30], arcs: [arc(0, 1, '')], names: ['C', 'A'], o: 'B' }) : angleSpec({ rays: [0, 115], arcs: [arc(0, 1, '')], names: ['F', 'D'], o: 'E' }), 12)} qs={[w('∠ABC is 30°. What kind of angle is it?', 'acute', 'obtuse', 'right'), w('∠DEF is 115°. What kind of angle is it?', 'obtuse', 'acute', 'right'), w('An angle between 90° and 180° is …', 'obtuse', 'acute', 'a straight angle')]} />),
    s('teach', 'On a straight line', 'TB 5B p. 71', () => (
      <Teach
        title="Angles on a straight line: 180°"
        scene="sky"
        guide={{ who: 'jessie', text: 'Half a turn is 180°.' }}
        cards={[
          { head: 'two right angles', body: '∠AOC + ∠BOC = 90° + 90° = 180°', visual: fig(LINE_RIGHT, 11) },
          { head: '100° and 80°', body: '∠JOL + ∠KOL = 100° + 80° = 180°', visual: fig(LINE_JK, 11) },
          { head: 'three angles', body: 'p + q + r = 90° + 42° + 48° = 180°', visual: fig(LINE_PQR, 11) },
          { head: 'the rule', body: 'The sum of angles on a straight line is 180°.', visual: eq('sum = 180°') },
        ]}
      />
    )),
    s('lab', 'Move the rays', 'TB 5B p. 71', () => <AngleLab mode="line" />),
    s('find', 'Find the unknown angle', 'TB 5B p. 72', () => <AskAbout tag="angles on a straight line" scene="paper" intro="Take the known angles away from 180°." visual={(qi) => fig(qi < 2 ? LINE_K : LINE_C, 14)} qs={[w('UV is a straight line. 15° + 144° + k = ?', '180°', '360°', '90°'), w('Find k.', '21°', '31°', '159°'), w('DE is a straight line. Find c.', '101°', '79°', '111°')]} />),
  ]),
  section(C10, 'vert', 'When two straight lines cross, the vertically opposite angles are equal.', { scene: 'rail', sprites: ['car'] }, [
    s('teach', 'Vertically opposite angles', 'TB 5B pp. 73–74', () => (
      <Teach
        title="Two lines cross: opposite angles are equal"
        scene="sky"
        guide={{ who: 'bolt', text: 'Opposite angles make a bow tie.' }}
        cards={[
          { head: 'perpendicular lines', body: 'AC ⊥ BD: all four angles are 90°.', visual: fig(CROSS_RIGHT, 10) },
          { head: 'two lines cross', body: '∠EOH = ∠GOF = 115° · ∠HOF = ∠EOG = 65°', visual: fig(CROSS_EF, 10) },
          { head: 'why?', body: 'Each of them makes 180° with the same neighbour: 180° − 65° = 115° both times.', visual: eq('a + b = 180° = c + b, so a = c') },
          { head: 'yellow box', body: 'a = c and b = d', visual: <YellowBox /> },
        ]}
      />
    )),
    s('lab', 'Turn one line', 'TB 5B p. 73', () => <AngleLab mode="cross" />),
    s('find', 'Find the angles', 'TB 5B p. 74', () => <AskAbout tag="vertically opposite angles" scene="paper" intro="Use vertically opposite angles and angles on a straight line." visual={(qi) => fig(qi === 0 ? CROSS_AOD : CROSS_KL, 13)} qs={[w('AB and CD are straight lines. What is ∠AOD?', '107°', '73°', '60°'), w('KL and MN are straight lines. Find a.', '127°', '53°', '37°'), w('Find b.', '53°', '127°', '37°'), w('Find c.', '127°', '53°', '180°')]} />),
  ]),
  section(C10, 'point', 'Angles at a point add up to 360°.', { scene: 'field', sprites: ['sun'] }, [
    s('teach', 'At a point', 'TB 5B pp. 76–77', () => (
      <Teach
        title="Angles at a point: 360°"
        scene="sky"
        guide={{ who: 'pip', text: 'A whole turn is 360°.' }}
        cards={[
          { head: 'four right angles', body: '90° + 90° + 90° + 90° = 360°', visual: fig(POINT_RIGHT, 10) },
          { head: 'four angles', body: '60° + 70° + 130° + 100° = 360°', visual: fig(POINT_ABCD, 10) },
          { head: 'a wind turbine', body: 'Three equal angles: 360° ÷ 3 = 120° each.', visual: <Turbine /> },
          { head: 'the rule', body: 'The sum of angles at a point is 360°.', visual: eq('sum = 360°') },
        ]}
      />
    )),
    s('lab', 'Move the rays', 'TB 5B p. 76', () => <AngleLab mode="point" />),
    s('find', 'Find the unknown angle', 'TB 5B pp. 77–78', () => <AskAbout tag="angles at a point" scene="paper" intro="Take the known angles away from 360°. Remember the right angles!" visual={(qi) => fig([POINT_H, POINT_X, POINT_K][Math.min(qi, 2)], 13)} qs={[w('Find h.', '160°', '250°', '70°'), w('Find x.', '22°', '42°', '338°'), w('Find k.', '50°', '140°', '40°')]} />),
  ]),
  section(C10, 'unknown', 'Combine the rules: straight lines, vertically opposite angles and angles at a point.', { scene: 'paper', sprites: ['pencil'] }, [
    s('q', 'Three lines', 'TB 5B p. 79', () => <AskAbout tag="unknown angles" scene="paper" intro="AOB, COD and EOF are straight lines. Find q." visual={fig(UNK_Q, 15)} qs={[w('∠AOE is vertically opposite ∠BOF. ∠AOE = ?', '28°', '63°', '152°'), w('On line AB: 63° + 45° + q + 28° = ?', '180°', '360°', '90°'), w('Find q.', '44°', '54°', '72°')]} />),
    s('voz', 'Two steps', 'TB 5B p. 79', () => <AskAbout tag="unknown angles" scene="paper" intro="WX and YZ are straight lines. Find ∠VOZ." visual={fig(UNK_VOZ, 15)} qs={[w('∠ZOX is vertically opposite ∠WOY. ∠ZOX = ?', '72°', '108°', '65°'), w('∠VOZ = 65° + 72° = ?', '137°', '43°', '127°')]} />),
    s('kol', 'Two methods', 'TB 5B p. 79', () => <AskAbout tag="unknown angles" scene="paper" intro="JL and KM are straight lines. ON ⊥ JL. ∠KON = 115°. Find ∠KOL." visual={fig(UNK_KOL, 15)} qs={[w('Method 1: ∠KOL = 360° − 90° − 115° = ?', '155°', '65°', '245°'), w('Method 2: ∠KOJ = 115° − 90° = ?', '25°', '65°', '205°'), w('Then ∠KOL = 180° − 25° = ?', '155°', '165°', '115°')]} />),
    s('talk', 'Which first?', 'TB 5B p. 80', () => <AskAbout tag="math talk" scene="paper" intro="POQ and LOM are straight lines. Two friends find y and z in different orders." visual={fig(UNK_YZ, 15)} qs={[w('y = 180° − 110° = ?', '70°', '80°', '110°'), w('∠MOP is vertically opposite 110°. So z = 110° − 22° = ?', '88°', '92°', '68°'), w('Check: z + y + 22° = ?', '180°', '360°', '200°'), w('Can both orders be right?', 'Yes, both give y = 70° and z = 88°', 'No, only one order works')]} />),
  ], 25),
  section(C10, 'around', 'Angle rules in scissors, a ceiling fan, an ironing board, a railing and a road junction.', { scene: 'kitchen', sprites: ['shirt'] }, [
    s('scissors', 'A pair of scissors', 'TB 5B p. 81', () => <AskAbout tag="mathematics around us" scene="class" intro="The blades of a pair of scissors are two straight lines crossing at the screw." visual={<Scissors open={40} values={['40°', '', '', '']} />} qs={[w('The blades open at 40°. What is the opposite angle, between the handles?', '40°', '140°', '320°'), w('What are the two side angles?', '140°', '40°', '50°'), w('Which rule did you use for the side angles?', 'angles on a straight line', 'angles at a point', 'angles in a triangle')]} />),
    s('fan', 'A ceiling fan', 'TB 5B p. 81', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="Ceiling fans have equally spaced blades." visual={<CeilingFan blades={3} />} qs={[w('A 3-blade fan: what angle between neighbouring blades?', '120°', '90°', '60°'), w('A 4-blade fan?', '90°', '120°', '45°'), w('A 5-blade fan?', '72°', '60°', '75°'), w('Which rule?', 'angles at a point add up to 360°', 'angles on a straight line', 'vertically opposite angles')]} />),
    s('ironing', 'An ironing board', 'TB 5B p. 81', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="The legs of an ironing board cross like an X." visual={<IroningBoard cross={70} values={['70°', '', '', '']} />} qs={[w('p = 70°. What is r, opposite p?', '70°', '110°', '290°'), w('What is q, next to p?', '110°', '70°', '20°'), w('What is p + q + r + s?', '360°', '180°', '280°')]} />),
    s('railing', 'A staircase railing', 'TB 5B p. 81', () => <AskAbout tag="mathematics around us" scene="park" intro="The slanted rail meets an upright post." visual={<Railing slope={35} labels={{ acute: '55°', obtuse: '?' }} />} qs={[w('The acute angle is 55°. What is the obtuse angle beside it?', '125°', '135°', '35°'), w('Why?', 'They are angles on a straight line', 'They are vertically opposite', 'They are equal')]} />),
  ]),
  section(C10, 'think', 'One student’s working: is it right?', { scene: 'class', sprites: ['dice'] }, [
    s('vote', 'Do you agree?', 'TB 5B p. 81', () => <ClaimVote prompt={<>UV is a straight line. Three angles sit on it: 15°, k and 144°.</>} visual={fig(LINE_K, 13)} claims={[{ who: 'ravi', text: 'k = 360° − 15° − 144° = 201°', right: false }, { who: 'jessie', text: 'k = 180° − 15° − 144° = 21°', right: true }]} why="These angles are on a straight line, not around a point, so they add up to 180°. A 201° angle would not even fit!" />),
  ]),
  section(C10, 'learnt', 'Angles on a straight line, vertically opposite angles, angles at a point.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 5B p. 82', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'bolt', text: '180°, equal, 360°!' }}
        cards={[
          { head: 'straight line', body: '156° + 24° = 180°', visual: fig(onLine([0, 24, 180], [arc(0, 1, '24°'), arc(1, 2, '156°')], ['', '', ''], ''), 9) },
          { head: 'vertically opposite', body: '∠AOD = ∠COB = 58° · ∠AOC = ∠DOB = 122°', visual: fig(angleSpec({ rays: [0, 58, 180, 238], arcs: [arc(0, 1, '58°'), arc(1, 2, '122°'), arc(2, 3, '58°'), arc(3, 0, '122°')], names: ['B', 'C', 'A', 'D'] }), 9) },
          { head: 'at a point', body: '230° + 55° + 75° = 360°', visual: fig(angleSpec({ rays: [0, 55, 130], arcs: [arc(0, 1, '55°'), arc(1, 2, '75°'), arc(2, 0, '230°', true)], o: '' }), 9) },
          { head: 'combine them', body: 'Name the rule at every step.', visual: eq('line · opposite · point') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 5B p. 82 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: 'Find m.', visual: fig(onLine([0, 37, 180], [arc(0, 1, '37°'), arc(1, 2, 'm')], ['', '', ''], ''), 10), options: ['143°', '323°', '53°'], answer: '143°' },
          { prompt: 'Two lines cross. One angle is 48°. The opposite angle is …', visual: fig(angleSpec({ rays: [0, 48, 180, 228], arcs: [arc(0, 1, '48°'), arc(2, 3, '?')] }), 10), options: ['48°', '132°', '312°'], answer: '48°' },
          { prompt: 'Find n.', visual: fig(angleSpec({ rays: [0, 90, 215], arcs: [arc(1, 2, 'n'), arc(2, 0, '145°')], rights: [[0, 1]], o: '' }), 10), options: ['125°', '35°', '145°'], answer: '125°' },
        ]}
      />
    )),
  ]),
]

const LT2_AB = angleSpec({ rays: [70, 160, 250, 340], arcs: [arc(1, 2, '?')], names: ['D', 'A', 'C', 'B'] })
const LT2_J = angleSpec({ rays: [20, 132, 200, 258, 312], arcs: [arc(0, 1, '112°'), arc(2, 3, '58°'), arc(3, 4, 'j')], names: ['E', 'G', 'D', '', 'F'] })
const LT2_GH = angleSpec({ rays: [0, 46, 138, 180, 226, 318], arcs: [arc(0, 1, '46°'), arc(1, 2, '92°'), arc(3, 4, 'g'), arc(4, 5, 'h')], names: ['S', 'P', 'M', 'R', 'Q', 'N'] })
const LT4_MN = angleSpec({ rays: [0, 35, 110, 180, 215], arcs: [arc(0, 1, 'n'), arc(1, 2, '75°'), arc(2, 3, '70°'), arc(4, 0, 'm')], names: ['T', 'U', 'W', 'S', 'V'] })
const LT4_ABCD = angleSpec({ rays: [0, 105, 137, 180, 285, 317], arcs: [arc(0, 1, '105°'), arc(1, 2, '32°'), arc(2, 3, 'a'), arc(3, 4, 'd'), arc(4, 5, 'b'), arc(5, 0, 'c')], names: ['M', 'R', 'P', 'N', 'S', 'Q'] })

const c10Tries: Deck[] = [
  letsTry(C10, 1, 'line', '72', 'Straight lines', { scene: 'paper', sprites: ['pencil'] },
    [s('a', 'Let’s Try 1', 'TB 5B p. 72', () => <AskAbout tag="angles on a straight line" scene="paper" intro="Find the unknown angle." visual={(qi) => fig(qi === 0 ? onLine([0, 24, 180], [arc(0, 1, '24°'), arc(1, 2, 'w')], ['N', '', 'M'], '') : onLine([0, 35, 50, 180], [arc(0, 1, '35°'), arc(1, 2, 'x'), arc(2, 3, '130°')], ['B', '', '', 'A'], ''), 14)} qs={[w('MN is a straight line. Find w.', '156°', '66°', '336°'), w('AB is a straight line. Find x.', '15°', '25°', '195°')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="angles on a straight line" scene="paper" intro="Find the unknown angle." visual={fig(onLine([0, 62, 117, 180], [arc(0, 1, '62°'), arc(1, 2, 'y'), arc(2, 3, '63°')], ['', '', '', ''], ''), 14)} qs={[w('Find y.', '55°', '65°', '235°')]} />)]),
  letsTry(C10, 2, 'vert', '75', 'Vertically opposite', { scene: 'paper', sprites: ['pencil'] },
    [s('a', 'Let’s Try 2', 'TB 5B p. 75', () => <AskAbout tag="vertically opposite angles" scene="paper" intro="Find the angles." visual={(qi) => fig([LT2_AB, LT2_J, LT2_GH, LT2_GH][Math.min(qi, 3)], 14)} qs={[w('AB and CD are straight lines. Which angle is equal to ∠AOC?', '∠DOB', '∠AOD', '∠COB'), w('DE and FG are straight lines. Find j.', '54°', '10°', '122°'), w('MN, PQ and RS are straight lines. Find g.', '46°', '92°', '134°'), w('Find h.', '92°', '46°', '88°')]} />)],
    [s('m1', 'lab', 'more', () => <AngleLab mode="cross" />)]),
  letsTry(C10, 3, 'point', '78', 'At a point', { scene: 'paper', sprites: ['pencil'] },
    [s('a', 'Let’s Try 3', 'TB 5B p. 78', () => <AskAbout tag="angles at a point" scene="paper" intro="Find the unknown angles." visual={(qi) => fig([angleSpec({ rays: [0, 50], arcs: [arc(0, 1, '50°'), arc(1, 0, 'h', true)], o: '' }), angleSpec({ rays: [0, 90, 160], arcs: [arc(1, 2, 'b'), arc(2, 0, '200°', true)], rights: [[0, 1]], o: '' }), angleSpec({ rays: [0, 60, 180], arcs: [arc(0, 1, '60°'), arc(1, 2, 'x')], o: '' }), angleSpec({ rays: [0, 20, 43], arcs: [arc(0, 1, '20°'), arc(1, 2, '23°'), arc(2, 0, 'j', true)], o: '' })][Math.min(qi, 3)], 13)} qs={[w('Find h.', '310°', '130°', '50°'), w('Find b.', '70°', '160°', '110°'), w('Find x.', '120°', '300°', '60°'), w('Find j.', '317°', '137°', '43°')]} />)],
    [s('m1', 'turbine', 'more', () => <AskAbout tag="angles at a point" scene="field" intro="A wind turbine has 3 equal blades." visual={<Turbine />} qs={[w('What is the angle between two blades?', '120°', '90°', '180°')]} />)]),
  letsTry(C10, 4, 'unknown', '80', 'Unknown angles', { scene: 'paper', sprites: ['pencil'] },
    [s('a', 'Let’s Try 4', 'TB 5B p. 80', () => <AskAbout tag="unknown angles" scene="paper" intro="Find the unknown angles." visual={(qi) => fig(qi < 2 ? LT4_MN : LT4_ABCD, 15)} qs={[w('ST and UV are straight lines. Find n.', '35°', '145°', '45°'), w('Find m.', '145°', '35°', '215°'), w('MN, PQ and RS are straight lines. Find a.', '43°', '32°', '75°'), w('Find b.', '32°', '43°', '105°'), w('Find c.', '43°', '32°', '137°'), w('Find d.', '105°', '75°', '43°')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="unknown angles" scene="paper" intro="Find the unknown angle." visual={fig(UNK_YZ, 14)} qs={[w('Find y.', '70°', '110°', '88°'), w('Find z.', '88°', '70°', '92°')]} />)]),
]

const c10Tools: Deck[] = [
  tool(C10, 'p5-anglelab', 'Angle facts', 'Move the rays: on a line, where two lines cross, and at a point.', 'line', 'paper', ['pencil'], () => <AngleLab />),
]

// ===========================================================================
// Chapter 11: Properties of Triangles
// ===========================================================================

const T_EQUI = tri(60, 60, { names: ['F', 'E', 'D'], at: [{ text: 'c' }, { text: 'b' }, { text: 'a' }], ticks: [[0, 1], [1, 2], [2, 0]] })
const T_ISO = tri(70, 70, { names: ['L', 'K', 'J'], at: [{ text: 'e' }, { text: 'f' }], ticks: [[0, 2], [1, 2]] })
const T_RIGHT = tri(90, 35, { names: ['H', 'G', 'I'], at: [{ right: true }] })
const T_ACUTE = tri(65, 55, { names: ['P', 'Q', 'R'], at: [{ text: '65°' }, { text: '55°' }, { text: '60°' }] })
const T_OBT = tri(120, 25, { names: ['B', 'C', 'A'], L: 7, at: [{ text: '120°' }, { text: '25°' }, { text: '35°' }] })

const T_XYZ = tri(35, 50, { names: ['X', 'Y', 'Z'], at: [{ text: '35°' }, { text: '50°' }, { text: '?' }] })
const T_ABC = tri(56, 56, { names: ['C', 'B', 'A'], at: [{ text: '?' }, { text: '' }, { text: '68°' }], ticks: [[0, 2], [1, 2]] })
const T_FGH = tri(27, 27, { names: ['F', 'G', 'H'], L: 12, at: [{ text: '27°' }, { text: '?' }], ticks: [[0, 2], [1, 2]] })
const T_KLM = tri(90, 40, { names: ['L', 'M', 'K'], at: [{ right: true }, { text: '40°' }, { text: '?' }] })

/** BCD is a straight line; ∠DAC = 72°, ∠ADC = 48°, ∠ABC = 26° (TB 5B p. 94). */
const T_BCD = (() => {
  const D: P = [0, 6]
  const C: P = [6, 6]
  const A = meet(D, 48, C, 120)
  const B = meet(A, -26 + 180 + 180, C, 0)
  const f = fit([A, B, C, D])
  const [a, b, c, d] = [A, B, C, D].map(f.at)
  return {
    w: f.w,
    h: f.h,
    polys: [{ pts: [a, d, c], fill: '#ffe9b8' }, { pts: [a, c, b], fill: '#cfe2ff' }],
    arcs: [{ at: a, a: d, b: c, text: '72°', r: 1.1 }, { at: d, a: a, b: c, text: '48°', r: 1.1 }, { at: b, a: a, b: c, text: '26°', r: 1.6 }, { at: c, a: a, b: b, text: 'x', r: 1.1, colour: '#1f6fd0' }],
    pts: [{ at: a, name: 'A' }, { at: b, name: 'B' }, { at: c, name: 'C' }, { at: d, name: 'D' }],
  } as FigSpec
})()

/** EFH is right-angled at F; EH = GH; ∠EHG = 66° (TB 5B p. 95). */
const T_EFGH = (() => {
  const F: P = [0, 0]
  const H: P = [4, 0]
  const E = meet(H, 180 - 66, F, 90)
  const eh = Math.hypot(E[0] - H[0], E[1] - H[1])
  const G: P = [H[0] - eh, 0]
  const f = fit([E, F, G, H])
  const [e, ff, g, h] = [E, F, G, H].map(f.at)
  return {
    w: f.w,
    h: f.h,
    polys: [{ pts: [e, g, h], fill: '#cfe2ff' }, { pts: [e, ff, h], fill: '#ffe9b8' }],
    rights: [{ at: ff, a: e, b: h }],
    arcs: [{ at: h, a: e, b: g, text: '66°', r: 1.1 }, { at: e, a: ff, b: h, text: 'a', r: 2.2 }, { at: e, a: g, b: ff, text: 'b', r: 2.2, colour: '#1f6fd0' }],
    marks: [{ a: e, b: h, ticks: 1 }, { a: g, b: h, ticks: 1 }],
    pts: [{ at: e, name: 'E' }, { at: ff, name: 'F' }, { at: g, name: 'G' }, { at: h, name: 'H' }],
  } as FigSpec
})()

const c11: Deck[] = [
  section(C11, 'opener', 'A kite of four right-angled triangles, a triangle with three equal sides: triangles have properties too.', { scene: 'sky', sprites: ['kite'] }, [
    s('kite', 'Triangles all around', 'TB 5B p. 83', () => (
      <Story
        scene="sky"
        cast={[{ who: 'ravi', x: 14 }, { who: 'jessie', x: 82, flip: true }]}
        lines={[
          { who: 'ravi', text: 'My kite is made of *4 right-angled triangles*.', show: <Kite /> },
          { who: 'jessie', text: 'This road sign is a triangle with *3 equal sides*. Its angles look equal too.', show: <GiveWay size={9} /> },
          { who: 'ravi', text: 'A clothes hanger is a triangle with *2 equal sides*.', show: <Hanger base={30} /> },
          { who: 'jessie', text: 'What do the *sides and angles* of each kind of triangle tell us?', show: row(<>{fig(T_EQUI, 6)}{fig(T_ISO, 6)}{fig(T_RIGHT, 6)}</>) },
        ]}
      />
    )),
  ], 10),
  section(C11, 'types', 'Triangles by their angles (acute-angled, right-angled, obtuse-angled) and by their sides (equilateral, isosceles).', { scene: 'paper', sprites: ['pencil'] }, [
    s('angles', 'By their angles', 'TB 5B pp. 84–85', () => (
      <Teach
        title="Named by the biggest angle"
        scene="sky"
        guide={{ who: 'pip', text: 'Look for a right angle or an obtuse angle.' }}
        cards={[
          { head: 'right-angled', body: 'One angle is a right angle; two sides are perpendicular.', visual: fig(T_RIGHT, 9) },
          { head: 'acute-angled', body: 'All three angles are acute.', visual: fig(T_ACUTE, 9) },
          { head: 'obtuse-angled', body: 'One angle is obtuse.', visual: fig(T_OBT, 9) },
          { head: 'only one?', body: 'A triangle can have at most one right angle or one obtuse angle.', visual: eq('the angles add up to 180°') },
        ]}
      />
    )),
    s('sides', 'By their sides', 'TB 5B pp. 86–87', () => (
      <Teach
        title="Equal sides, equal angles"
        scene="sky"
        guide={{ who: 'jessie', text: 'Fold a cut-out to see it!' }}
        cards={[
          { head: 'equilateral', body: '3 equal sides and 3 equal angles: a = b = c = 60°', visual: fig(T_EQUI, 9) },
          { head: 'any size', body: 'A small equilateral triangle still has 60° angles: the size does not change the angles.', visual: row(<>{fig(T_EQUI, 4)}{fig(T_EQUI, 8)}</>) },
          { head: 'isosceles', body: '2 equal sides. The base angles opposite them are equal: e = f.', visual: fig(T_ISO, 9) },
          { head: 'an example', body: 'FGH is isosceles with FH = GH. ∠HFG = 27°, so ∠FGH = 27°.', visual: fig(T_FGH, 9) },
        ]}
      />
    )),
    s('lab', 'Drag a corner', 'TB 5B p. 88', () => <TriLab />, ['Try to make a right-angled isosceles triangle. Can you make an obtuse-angled one with a right angle?']),
    s('vote', 'Who is correct?', 'TB 5B p. 88', () => <ClaimVote prompt={<>Three statements about triangles. Which one is NOT true?</>} visual={row(<>{fig(tri(45, 45, { at: [{ text: '45°' }, { text: '45°' }, { right: true }], ticks: [[0, 2], [1, 2]] }), 7)}{fig(T_EQUI, 6)}</>)} claims={[{ who: 'pip', text: 'A right-angled triangle can also be isosceles.', right: false }, { who: 'bolt', text: 'An obtuse-angled triangle may have a right angle.', right: true }, { who: 'jessie', text: 'An equilateral triangle is a special isosceles triangle.', right: false }]} why="An obtuse angle and a right angle already add up to more than 180°, so no triangle can have both. The other two statements are true." />),
  ]),
  section(C11, 'sum', 'The three angles of any triangle add up to 180°.', { scene: 'paper', sprites: ['pencil'] }, [
    s('tear', 'Tear off the corners', 'TB 5B p. 90', () => <TearCorners angles={[35, 25, 120]} />, ['The three corners fit together on a straight line: 180°.']),
    s('right', 'Two acute angles', 'TB 5B p. 91', () => <AskAbout tag="angle sum" scene="paper" intro="In a right-angled triangle, x + y + 90° = 180°." visual={fig(tri(90, 35, { names: ['C', 'B', 'A'], at: [{ right: true }, { text: 'y' }, { text: 'x' }] }), 12)} qs={[w('What is x + y?', '90°', '180°', '45°'), w('If y = 35°, what is x?', '55°', '145°', '65°'), w('Can a right-angled triangle have an obtuse angle?', 'No', 'Yes')]} />),
    s('find', 'Find the angle', 'TB 5B pp. 92–93', () => <AskAbout tag="angle sum" scene="paper" intro="Use 180°, and the properties of each triangle." visual={(qi) => fig([T_XYZ, T_ABC, T_EQUI, T_KLM][Math.min(qi, 3)], 13)} qs={[w('Find ∠XZY.', '95°', '85°', '275°'), w('ABC is isosceles with AB = AC. Find ∠ACB.', '56°', '112°', '68°'), w('Each angle of an equilateral triangle is …', '60°', '90°', '45°'), w('KLM is right-angled at L. Find ∠MKL.', '50°', '40°', '140°')]} />),
  ]),
  section(C11, 'unknown', 'Unknown angles in figures made of triangles and straight lines.', { scene: 'paper', sprites: ['pencil'] }, [
    s('bcd', 'Two methods', 'TB 5B p. 94', () => <AskAbout tag="unknown angles" scene="paper" intro="BCD is a straight line. Find x." visual={fig(T_BCD, 16)} qs={[w('Method 1: ∠ACD = 180° − 48° − 72° = ?', '60°', '120°', '50°'), w('x = 180° − 60° = ?', '120°', '60°', '106°'), w('Method 2: in the big triangle ABD, ∠CAB = 180° − 48° − 26° − 72° = ?', '34°', '46°', '58°'), w('x = 180° − 26° − 34° = ?', '120°', '146°', '94°')]} />),
    s('efgh', 'Isosceles and right-angled', 'TB 5B p. 95', () => <AskAbout tag="unknown angles" scene="paper" intro="EFH is right-angled at F. EGH is isosceles with EH = GH. ∠EHG = 66°." visual={fig(T_EFGH, 14)} qs={[w('Find a (∠FEH).', '24°', '66°', '34°'), w('∠HEG = (180° − 66°) ÷ 2 = ?', '57°', '114°', '48°'), w('Find b (∠GEF).', '33°', '57°', '24°')]} />),
  ], 25),
  section(C11, 'draw', 'Drawing triangles on grids, and with a ruler, protractor and set square.', { scene: 'paper', sprites: ['pencil'] }, [
    s('grid', 'On a square grid', 'TB 5B pp. 98–100', () => (
      <Teach
        title="Count the units"
        scene="sky"
        guide={{ who: 'bolt', text: 'Draw the base first.' }}
        cards={[
          { head: 'right-angled ABC', body: 'AC = 4 units up, BC = 5 units across, then join AB.', visual: fig({ w: 7, h: 6, grid: true, polys: [{ pts: [[1, 1], [1, 5], [6, 5]] }], rights: [{ at: [1, 5], a: [1, 1], b: [6, 5] }], pts: [{ at: [1, 1], name: 'A' }, { at: [1, 5], name: 'C' }, { at: [6, 5], name: 'B' }] }, 9) },
          { head: 'isosceles DEF', body: 'Base EF = 4 units. D is 3 units above the midpoint of EF.', visual: fig({ w: 6, h: 5, grid: true, polys: [{ pts: [[1, 4], [5, 4], [3, 1]] }], marks: [{ a: [1, 4], b: [3, 1], ticks: 1 }, { a: [5, 4], b: [3, 1], ticks: 1 }], segs: [{ a: [3, 1], b: [3, 4], dash: true, colour: '#e8423f' }], pts: [{ at: [3, 1], name: 'D' }, { at: [1, 4], name: 'E' }, { at: [5, 4], name: 'F' }] }, 9) },
          { head: 'obtuse-angled JKL', body: 'KL = 6 units. Put J above and to the right of L, so ∠JLK is obtuse.', visual: fig({ w: 10, h: 5, grid: true, polys: [{ pts: [[1, 4], [7, 4], [9, 1]] }], pts: [{ at: [1, 4], name: 'K' }, { at: [7, 4], name: 'L' }, { at: [9, 1], name: 'J' }] }, 9) },
          { head: 'many answers', body: 'J can go anywhere that makes ∠JLK bigger than 90°.', visual: eq('∠JLK > 90°') },
        ]}
      />
    )),
    s('tools', 'With a protractor', 'TB 5B pp. 101–103', () => (
      <Teach
        title="Base, angle, angle"
        scene="sky"
        guide={{ who: 'pip', text: 'Where the two arms cross is the third corner.' }}
        cards={[
          { head: 'BC = 5 cm, ∠B = 50°, ∠C = 45°', body: 'Draw BC. Draw 50° at B and 45° at C. They meet at A.', visual: fig(tri(50, 45, { names: ['B', 'C', 'A'], at: [{ text: '50°' }, { text: '45°' }], extra: (_, [b, c]) => ({ dims: [{ a: b, b: c, text: '5 cm', off: -1 }] }) }), 9) },
          { head: 'PQ = 4 cm, PR = 3 cm, ∠P = 125°', body: 'Draw PQ, then 125° at P. Measure 3 cm along it for R.', visual: fig(tri(125, 32, { names: ['P', 'Q', 'R'], L: 4, at: [{ text: '125°' }] }), 9) },
          { head: 'XY = YZ = 5 cm, ∠Y = 90°', body: 'Use a set square for the right angle at Y.', visual: fig(tri(90, 45, { names: ['Y', 'Z', 'X'], L: 5, at: [{ right: true }], ticks: [[0, 1], [0, 2]] }), 9) },
          { head: 'check', body: 'Measure the third angle: 180° minus the other two.', visual: eq('∠A = 180° − 50° − 45° = 85°') },
        ]}
      />
    )),
    s('pick', 'Which drawing?', 'TB 5B p. 99', () => <AskAbout tag="drawing triangles" scene="paper" intro="Which drawing shows an isosceles triangle with base 4 units and height 3 units?" visual={row(<>{['P', 'Q', 'R'].map((n, i) => <div key={n} style={{ display: 'grid', justifyItems: 'center', fontWeight: 800 }}>{fig({ w: 6, h: 5, grid: true, polys: [{ pts: [[[1, 4], [5, 4], [3, 1]], [[1, 4], [5, 4], [4, 1]], [[1, 4], [4, 4], [2.5, 1]]][i] as P[] }] }, 6)}{n}</div>)}</>)} qs={[w('Which one?', 'P', 'Q', 'R'), w('Why not Q?', 'Its top is not above the middle of the base', 'Its base is too short', 'It is too tall'), w('Why not R?', 'Its base is 3 units, not 4', 'It is not isosceles', 'It is too tall')]} />),
  ]),
  section(C11, 'around', 'Triangles in hangers, roofs, bridges, road signs and kites.', { scene: 'park', sprites: ['shirt'] }, [
    s('hanger', 'A clothes hanger', 'TB 5B p. 104', () => <AskAbout tag="mathematics around us" scene="class" intro="A clothes hanger is an isosceles, obtuse-angled triangle." visual={<Hanger base={25} label="25°" />} qs={[w('Each base angle is 25°. What is the top angle?', '130°', '155°', '65°'), w('What type of triangle is it by its angles?', 'obtuse-angled', 'acute-angled', 'right-angled'), w('Why are the base angles of hangers small?', 'Steep sides would let clothes slide off', 'To make it equilateral', 'There is no reason')]} />),
    s('roof', 'A roof truss', 'TB 5B p. 104', () => <AskAbout tag="mathematics around us" scene="park" intro="The gable of this house is an isosceles triangle." visual={<Gable />} qs={[w('Each base angle is 35°. What is the angle at the top of the roof?', '110°', '145°', '70°'), w('Which two sides of the gable are equal?', 'the two sloping sides', 'the base and one side', 'none')]} />),
    s('bridge', 'A truss bridge', 'TB 5B p. 104', () => <AskAbout tag="mathematics around us" scene="sea" intro="Truss bridges are built from triangles because triangles do not change shape when pushed." visual={<TrussBridge />} qs={[w('The triangles are equilateral. What is each angle?', '60°', '90°', '45°'), w('Two triangles meet on the top beam with one upside-down triangle between them. What angles do they make on the straight line?', '60° + 60° + 60° = 180°', '90° + 90°', '120° + 60° + 60°')]} />),
    s('sign', 'Give way', 'TB 5B p. 104', () => <AskAbout tag="mathematics around us" scene="rail" intro="A give-way sign is an equilateral triangle, upside down." visual={<GiveWay size={9} />} qs={[w('What is each angle?', '60°', '90°', '120°'), w('Each side is 90 cm. What is the perimeter?', '270 cm', '180 cm', '360 cm')]} />),
  ]),
  section(C11, 'think', 'Equilateral and isosceles together.', { scene: 'class', sprites: ['dice'] }, [
    s('vote', 'Who is correct?', 'TB 5B p. 104', () => <ClaimVote prompt={<>ABC is an equilateral triangle. ABD is isosceles with AD = AB. ∠DAE = 72°, where E is on the line through A and C. Find ∠ADB.</>} visual={eq('∠DAB = 72° + 60° = 132°')} claims={[{ who: 'ravi', text: '∠ADB = (180° − 72°) ÷ 6 = 18°', right: false }, { who: 'pip', text: '∠ADB = (180° − 132°) ÷ 2 = 24°', right: true }]} why="∠DAB = ∠DAE + ∠CAB = 72° + 60° = 132°. ABD is isosceles, so its base angles are equal: (180° − 132°) ÷ 2 = 24°." />),
  ]),
  section(C11, 'learnt', 'Types of triangles, the angle sum, unknown angles and drawing triangles.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 5B pp. 105–106', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'jessie', text: 'Always 180° inside.' }}
        cards={[
          { head: 'equilateral', body: 'all sides equal; every angle 60°', visual: fig(T_EQUI, 8) },
          { head: 'isosceles', body: 'two sides equal; base angles equal', visual: fig(T_ISO, 8) },
          { head: 'right-angled', body: 'one right angle; the other two add up to 90°', visual: fig(T_RIGHT, 8) },
          { head: 'angle sum', body: '35° + 25° + 120° = 180° · 30° + 60° + 90° = 180°', visual: fig(T_OBT, 8) },
        ]}
      />
    )),
    s('review', 'Review', 'TB 5B p. 106 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: 'Find the unknown angle.', visual: fig(tri(40, 100, { at: [{ text: '40°' }, { text: '100°' }, { text: '?' }] }), 9), options: ['40°', '60°', '140°'], answer: '40°' },
          { prompt: 'An isosceles triangle has a top angle of 30°. Each base angle is …', visual: fig(tri(75, 75, { at: [{ text: '?' }, { text: '?' }, { text: '30°' }], ticks: [[0, 2], [1, 2]] }), 7), options: ['75°', '150°', '60°'], answer: '75°' },
          { prompt: 'A triangle has angles 30°, 60° and 90°. It is …', visual: eq('30° + 60° + 90°'), options: ['right-angled', 'obtuse-angled', 'equilateral'], answer: 'right-angled' },
        ]}
      />
    )),
  ]),
]

const LT3_ABD = (() => {
  const A: P = [0, 0]
  const B: P = [7, 0]
  const C: P = [12, 0]
  const D = toward(B, 64, 7)
  const f = fit([A, B, C, D])
  const [a, b, c, d] = [A, B, C, D].map(f.at)
  return { w: f.w, h: f.h, polys: [{ pts: [a, b, d], fill: '#ffe9b8' }], segs: [{ a: b, b: c }], arcs: [{ at: b, a: c, b: d, text: '64°', r: 1.1 }, { at: b, a: d, b: a, text: 'g', r: 1.1, colour: '#1f6fd0' }, { at: a, a: b, b: d, text: 'h', r: 1.6, colour: '#1f6fd0' }], marks: [{ a: a, b: b, ticks: 1 }, { a: b, b: d, ticks: 1 }], pts: [{ at: a, name: 'A' }, { at: b, name: 'B' }, { at: c, name: 'C' }, { at: d, name: 'D' }] } as FigSpec
})()
const LT3_PQS = (() => {
  const Q: P = [6, 0]
  const R: P = [11, 0]
  const S = toward(Q, 60, 5)
  const P_ = meet(S, 240 - 26, Q, 180)
  const f = fit([P_, Q, R, S])
  const [p, q, r, s_] = [P_, Q, R, S].map(f.at)
  return { w: f.w, h: f.h, polys: [{ pts: [q, r, s_], fill: '#cfe2ff' }, { pts: [p, q, s_], fill: '#ffe9b8' }], arcs: [{ at: s_, a: p, b: q, text: '26°', r: 1.4 }, { at: p, a: q, b: s_, text: 'm', r: 2, colour: '#1f6fd0' }], marks: [{ a: q, b: r, ticks: 1 }, { a: r, b: s_, ticks: 1 }, { a: s_, b: q, ticks: 1 }], pts: [{ at: p, name: 'P' }, { at: q, name: 'Q' }, { at: r, name: 'R' }, { at: s_, name: 'S' }] } as FigSpec
})()

const c11Tries: Deck[] = [
  letsTry(C11, 1, 'types', '89', 'Types of triangles', { scene: 'paper', sprites: ['pencil'] },
    [s('a', 'Let’s Try 1', 'TB 5B p. 89', () => <AskAbout tag="types of triangles" scene="paper" intro="Name each triangle." visual={(qi) => fig([tri(80, 47, { names: ['S', 'T', 'U'], at: [{ text: '80°' }, { text: '47°' }, { text: '53°' }] }), tri(90, 50, { names: ['N', 'O', 'M'], at: [{ right: true }, { text: '50°' }, { text: '40°' }] }), tri(115, 25, { names: ['X', 'Y', 'Z'], L: 7, at: [{ text: '115°' }, { text: '25°' }, { text: '40°' }] }), T_EQUI, T_ISO][Math.min(qi, 4)], 12)} qs={[w('Triangle STU', 'acute-angled', 'right-angled', 'obtuse-angled'), w('Triangle MNO', 'right-angled', 'acute-angled', 'obtuse-angled'), w('Triangle XYZ', 'obtuse-angled', 'acute-angled', 'right-angled'), w('Equilateral triangle DEF: a = b = c = ?', '60°', '90°', '45°'), w('Isosceles triangle JKL: which angles are equal?', 'e and f', 'e and the top angle', 'none')]} />)],
    [s('m1', 'lab', 'more', () => <TriLab />)]),
  letsTry(C11, 2, 'sum', '93', 'Angle sum', { scene: 'paper', sprites: ['pencil'] },
    [s('a', 'Let’s Try 2', 'TB 5B p. 93', () => <AskAbout tag="angle sum" scene="paper" intro="Find the unknown angle." visual={(qi) => fig([tri(105, 48, { at: [{ text: '105°' }, { text: '48°' }, { text: 'a' }] }), tri(90, 55, { at: [{ right: true }, { text: '55°' }, { text: 'b' }] }), tri(60, 60, { at: [{ text: 'e' }], ticks: [[0, 1], [1, 2], [2, 0]] }), tri(71, 71, { at: [{ text: '71°' }, {}, { text: 'f' }], ticks: [[0, 2], [1, 2]] })][Math.min(qi, 3)], 12)} qs={[w('Find a.', '27°', '37°', '153°'), w('Find b.', '35°', '45°', '125°'), w('Find e.', '60°', '90°', '120°'), w('Find f.', '38°', '109°', '71°')]} />)],
    [s('m1', 'tear', 'more', () => <TearCorners angles={[48, 27, 105]} />)]),
  letsTry(C11, 3, 'unknown', '97', 'Unknown angles', { scene: 'paper', sprites: ['pencil'] },
    [
      s('a', 'Let’s Try 3(a)–(b)', 'TB 5B p. 97', () => <AskAbout tag="unknown angles" scene="paper" intro="Find the unknown angles." visual={(qi) => fig(qi < 2 ? LT3_ABD : LT3_PQS, 15)} qs={[w('ABC is a straight line; ABD is isosceles with BA = BD. ∠DBC = 64°. Find g.', '116°', '64°', '26°'), w('Find h.', '32°', '58°', '64°'), w('PQR is a straight line; QRS is equilateral. ∠QSP = 26°. Find m.', '34°', '94°', '26°')]} />),
      s('b', 'Let’s Try 3(c)', 'TB 5B p. 97', () => <AskAbout tag="unknown angles" scene="paper" intro="PRS is isosceles with RP = RS. PST is right-angled at T. ∠PRS = 50°, ∠TPS = 12°." visual={eq('∠PRS = 50° · ∠TPS = 12°')} qs={[w('Find ∠RPS.', '65°', '130°', '50°'), w('∠PST = 180° − 90° − 12° = ?', '78°', '88°', '102°'), w('∠RST = ∠RSP + ∠PST = ?', '143°', '153°', '133°')]} />),
    ],
    [s('m1', 'more', 'more', () => <AskAbout tag="unknown angles" scene="paper" intro="BCD is a straight line." visual={fig(T_BCD, 14)} qs={[w('Find ∠ACD.', '60°', '72°', '48°'), w('Find x.', '120°', '108°', '132°')]} />)]),
]

const c11Tools: Deck[] = [
  tool(C11, 'p5-trilab', 'Triangle maker', 'Drag a corner: the angles, equal sides and names update as you go.', 'types', 'paper', ['pencil'], () => <TriLab />),
]

// ===========================================================================
// Chapter 12: Properties of Parallelogram, Rhombus and Trapezium
// ===========================================================================

const qfig = (pts: [P, P, P, P], o: Parameters<typeof quadSpec>[1], size = 12) => fig(quadSpec(pts, o), size)

/** A trapezium with its top parallel to its base, drawn from its two base angles. */
function trapPts(dAng: number, cAng: number, base = 10, h = 4): [P, P, P, P] {
  const D: P = [1, h + 1]
  const C: P = [1 + base, h + 1]
  const A: P = [D[0] + h / Math.tan((dAng * Math.PI) / 180), 1]
  const B: P = [C[0] - h / Math.tan((cAng * Math.PI) / 180), 1]
  return [A, B, C, D]
}

/** ABCD: a trapezium with AB // DC, and ACD isosceles with CA = CD (TB 5B p. 119). */
const TRAP_Y = (() => {
  const D: P = [0, 6]
  const C: P = [8, 6]
  const A = meet(D, 74, C, 180 - 32)
  const B = meet(A, 0, C, 100)
  const f = fit([A, B, C, D])
  const [a, b, c, d] = [A, B, C, D].map(f.at)
  return { w: f.w, h: f.h, polys: [{ pts: [a, b, c, d], fill: '#e6f0ff' }], segs: [{ a, b: c }], marks: [{ a, b, arrows: 1 }, { a: d, b: c, arrows: 1 }, { a, b: c, ticks: 1 }, { a: d, b: c, ticks: 1 }], arcs: [{ at: d, a: c, b: a, text: '74°', r: 1.1 }, { at: b, a, b: c, text: '100°', r: 1.1 }, { at: c, a: b, b: a, text: 'y', r: 1.5, colour: '#1f6fd0' }], pts: [{ at: a, name: 'A' }, { at: b, name: 'B' }, { at: c, name: 'C' }, { at: d, name: 'D' }] } as FigSpec
})()

/** PQRS: a parallelogram with ∠SQR = 90° and ∠QSR = 51° (TB 5B p. 117). */
const PARA_A = (() => {
  const S: P = [0, 6]
  const R: P = [9, 6]
  const Q = meet(S, 51, R, 180 - 39)
  const P_: P = [Q[0] - (R[0] - S[0]), Q[1]]
  const f = fit([P_, Q, R, S])
  const [p, q, r, s_] = [P_, Q, R, S].map(f.at)
  return { w: f.w, h: f.h, polys: [{ pts: [p, q, r, s_], fill: '#e6f0ff' }], segs: [{ a: q, b: s_ }], rights: [{ at: q, a: s_, b: r }], arcs: [{ at: s_, a: r, b: q, text: '51°', r: 1.4 }, { at: p, a: q, b: s_, text: 'a', r: 1.1, colour: '#1f6fd0' }], marks: [{ a: p, b: q, arrows: 1 }, { a: s_, b: r, arrows: 1 }, { a: p, b: s_, arrows: 2 }, { a: q, b: r, arrows: 2 }], pts: [{ at: p, name: 'P' }, { at: q, name: 'Q' }, { at: r, name: 'R' }, { at: s_, name: 'S' }] } as FigSpec
})()

const PARA = quadPts('parallelogram', 65)
const RHOM = quadPts('rhombus', 60)

const c12: Deck[] = [
  section(C12, 'opener', 'Shapes made with geostrips: one pair of parallel sides, opposite angles that are equal. What makes each four-sided figure special?', { scene: 'class', sprites: ['block'] }, [
    s('strips', 'Geostrip shapes', 'TB 5B p. 107', () => (
      <Story
        scene="class"
        cast={[{ who: 'jessie', x: 14 }, { who: 'bolt', x: 82, flip: true }]}
        lines={[
          { who: 'jessie', text: 'My shape has *one pair of parallel sides*.', show: qfig(trapPts(65, 50), { kind: 'trapezium', angles: false }, 10) },
          { who: 'bolt', text: 'The *opposite angles* of my shape are equal.', show: qfig(PARA, { kind: 'parallelogram' }, 10) },
          { who: 'jessie', text: 'And this one has *4 equal sides* but no right angles.', show: qfig(RHOM, { kind: 'rhombus' }, 9) },
          { who: 'bolt', text: 'A *parallelogram*, a *rhombus* and a *trapezium*. Let’s find their properties!', show: <QuadLab /> },
        ]}
      />
    )),
  ], 10),
  section(C12, 'para', 'A parallelogram: opposite sides parallel and equal; opposite angles equal; angles between a pair of parallel sides add up to 180°.', { scene: 'paper', sprites: ['pencil'] }, [
    s('recap', 'Recap: squares and rectangles', 'TB 5B p. 108', () => <AskAbout tag="recap" scene="paper" intro="Squares and rectangles have 4 right angles and 2 pairs of parallel sides." visual={row(<>{qfig(quadPts('square'), { kind: 'square' }, 7)}{qfig(quadPts('rectangle'), { kind: 'rectangle' }, 8)}</>)} qs={[w('Square ABCD has sides of 8 cm. How long is DC?', '8 cm', '16 cm', '4 cm'), w('Rectangle EFGH is 10 cm by 7 cm. How long is EF?', '10 cm', '7 cm', '17 cm'), w('A diagonal cuts a right angle of a rectangle into 38° and a. Find a.', '52°', '142°', '38°')]} />),
    s('teach', 'Properties of a parallelogram', 'TB 5B pp. 109–110', () => (
      <Teach
        title="Parallelogram ABCD"
        scene="sky"
        guide={{ who: 'pip', text: 'Arrows mark parallel sides; ticks mark equal sides.' }}
        cards={[
          { head: 'opposite sides', body: 'AB = DC and AD = BC; AB // DC and AD // BC', visual: qfig(PARA, { kind: 'parallelogram', angles: false }, 9) },
          { head: 'opposite angles', body: 'Cut it and match: e = g and f = h.', visual: qfig(PARA, { kind: 'parallelogram', marks: false, angles: ['e', 'f', 'g', 'h'] }, 9) },
          { head: 'between parallel sides', body: 'e + h = 180° and f + g = 180°; also e + f = 180° and g + h = 180°.', visual: qfig(PARA, { kind: 'parallelogram', marks: false }, 9) },
          { head: 'so', body: 'Know one angle, and you know all four.', visual: eq('115° · 65° · 115° · 65°') },
        ]}
      />
    )),
    s('lab', 'Bend it', 'TB 5B p. 110', () => <QuadLab />),
  ]),
  section(C12, 'rhombus', 'A rhombus is a parallelogram with 4 equal sides.', { scene: 'paper', sprites: ['gem'] }, [
    s('teach', 'Properties of a rhombus', 'TB 5B pp. 112–113', () => (
      <Teach
        title="Rhombus EFGH"
        scene="sky"
        guide={{ who: 'jessie', text: 'Like a square pushed over.' }}
        cards={[
          { head: '4 equal sides', body: 'EF = FG = GH = HE', visual: qfig(RHOM, { kind: 'rhombus', angles: false, names: ['E', 'F', 'G', 'H'] }, 8) },
          { head: 'parallel sides', body: 'EF // HG and EH // FG', visual: qfig(RHOM, { kind: 'rhombus', angles: false, names: ['E', 'F', 'G', 'H'] }, 8) },
          { head: 'opposite angles', body: 'Fold along a diagonal: p = r and q = s. The halves are isosceles triangles.', visual: qfig(RHOM, { kind: 'rhombus', marks: false, angles: ['p', 'q', 'r', 's'], names: ['E', 'F', 'G', 'H'], diag: [[1, 3]] }, 8) },
          { head: 'between parallel sides', body: 'p + q = 180°, p + s = 180°, r + s = 180°, q + r = 180°', visual: qfig(RHOM, { kind: 'rhombus', marks: false, names: ['E', 'F', 'G', 'H'] }, 8) },
        ]}
      />
    )),
    s('vote', 'A square?', 'TB 5B p. 113', () => <ClaimVote prompt={<>Is a square a rhombus?</>} visual={qfig(quadPts('square'), { kind: 'square' }, 8)} claims={[{ who: 'ravi', text: 'No: a rhombus must lean over.', right: false }, { who: 'pip', text: 'Yes: it has 4 equal sides and 2 pairs of parallel sides.', right: true }]} why="A rhombus is any four-sided figure with 4 equal sides (and so 2 pairs of parallel sides). A square fits, with right angles as a bonus." />),
  ]),
  section(C12, 'trap', 'A trapezium has one pair of parallel sides; the angles between them add up to 180°.', { scene: 'paper', sprites: ['pencil'] }, [
    s('teach', 'Properties of a trapezium', 'TB 5B pp. 115–116', () => (
      <Teach
        title="Trapezium PQRS, PQ // SR"
        scene="sky"
        guide={{ who: 'bolt', text: 'Only one pair of parallel sides.' }}
        cards={[
          { head: 'one pair', body: 'PQ // SR', visual: qfig(trapPts(65, 50), { kind: 'trapezium', angles: false, names: ['P', 'Q', 'R', 'S'] }, 9) },
          { head: 'between the parallel sides', body: 'w + z = 180° and x + y = 180°', visual: qfig(trapPts(65, 50), { kind: 'trapezium', marks: false, angles: ['w', 'x', 'y', 'z'], names: ['P', 'Q', 'R', 'S'] }, 9) },
          { head: 'but not across', body: 'w + x is not 180°; z + y is not 180°.', visual: qfig(trapPts(65, 50), { kind: 'trapezium', marks: false, names: ['P', 'Q', 'R', 'S'] }, 9) },
          { head: 'many shapes', body: 'Some have 2 right angles; some have 2 equal sides.', visual: row(<>{qfig(trapPts(90, 55), { kind: 'trapezium', angles: false }, 5)}{qfig(trapPts(60, 60), { kind: 'trapezium', angles: false }, 5)}</>) },
        ]}
      />
    )),
    s('sort', 'Which is which?', 'TB 5B p. 116', () => <AskAbout tag="math talk" scene="paper" intro="Name each four-sided figure." visual={(qi) => [qfig(quadPts('rectangle'), { kind: 'rectangle' }, 9), qfig(RHOM, { kind: 'rhombus' }, 9), qfig(trapPts(90, 55), { kind: 'trapezium' }, 9), qfig(PARA, { kind: 'parallelogram' }, 9)][Math.min(qi, 3)]} qs={[w('This figure is a …', 'rectangle', 'trapezium', 'rhombus'), w('This one?', 'rhombus', 'square', 'trapezium'), w('This one?', 'trapezium', 'parallelogram', 'rectangle'), w('This one?', 'parallelogram', 'rhombus', 'trapezium')]} />),
  ]),
  section(C12, 'unknown', 'Unknown angles in parallelograms, rhombuses and trapeziums.', { scene: 'paper', sprites: ['pencil'] }, [
    s('para', 'In a parallelogram', 'TB 5B p. 117', () => <AskAbout tag="unknown angles" scene="paper" intro="Use the properties; name the one you use." visual={(qi) => (qi < 3 ? qfig(quadPts('parallelogram', 60), { kind: 'parallelogram', angles: ['120°', 'j', 'k', 'm'], names: ['E', 'F', 'G', 'H'] }, 13) : fig(PARA_A, 13))} qs={[w('EFGH is a parallelogram; ∠HEF = 120°. Find k.', '120°', '60°', '240°'), w('Find m.', '60°', '120°', '30°'), w('Find j.', '60°', '120°', '90°'), w('PQRS is a parallelogram; ∠SQR = 90°, ∠QSR = 51°. Find a.', '39°', '51°', '129°')]} />),
    s('rhom', 'In a rhombus', 'TB 5B p. 118', () => <AskAbout tag="unknown angles" scene="paper" intro="TUVW and EFGH are rhombuses." visual={(qi) => (qi < 3 ? qfig(quadPts('rhombus', 45), { kind: 'rhombus', angles: ['135°', 'g', 'e', 'f'], names: ['V', 'W', 'T', 'U'] }, 12) : qfig(quadPts('rhombus', 40), { kind: 'rhombus', angles: ['', '', '', '40°'], names: ['F', 'G', 'H', 'E'], diag: [[0, 2]] }, 12))} qs={[w('∠UVW = 135°. Find e.', '135°', '45°', '225°'), w('Find f.', '45°', '135°', '55°'), w('Find g.', '45°', '135°', '90°'), w('In EFGH, ∠HEF = 40°. Triangle FGH is isosceles. Find ∠GHF.', '70°', '140°', '40°')]} />),
    s('trap', 'In a trapezium', 'TB 5B p. 119', () => <AskAbout tag="unknown angles" scene="paper" intro="Angles between the parallel sides add up to 180°." visual={(qi) => (qi < 2 ? qfig(trapPts(78, 55), { kind: 'trapezium', angles: ['a', '125°', 'c', '78°'], names: ['W', 'X', 'Y', 'Z'] }, 13) : fig(TRAP_Y, 13))} qs={[w('WXYZ is a trapezium. Find a.', '102°', '78°', '112°'), w('Find c.', '55°', '125°', '65°'), w('ABCD: AB // DC, CA = CD, ∠CDA = 74°, ∠ABC = 100°. ∠ACD = ?', '32°', '74°', '106°'), w('Find y.', '48°', '32°', '80°')]} />),
  ], 25),
  section(C12, 'draw', 'Completing four-sided figures on a grid, and drawing them with a protractor and set square.', { scene: 'paper', sprites: ['pencil'] }, [
    s('para', 'Complete the parallelogram', 'TB 5B p. 121', () => <GridComplete given={[[2, 2], [6, 2], [5, 5]]} names={['A', 'B', 'C', 'D']} answer={[1, 5]} what="parallelogram ABCD" />, ['From B to C: 1 left, 3 down. So from A to D: 1 left, 3 down.']),
    s('rhom', 'Complete the rhombus', 'TB 5B pp. 122–123', () => <GridComplete given={[[3, 4], [5, 1], [7, 4]]} names={['H', 'E', 'F', 'G']} answer={[5, 7]} rows={8} what="rhombus EFGH" />, ['E is 2 right and 3 up from H. F is 2 right and 3 down from E. G is 2 left and 3 down from F.']),
    s('trap', 'Complete the trapezium', 'TB 5B p. 124', () => <GridComplete given={[[1, 5], [9, 5], [7, 2]]} names={['S', 'R', 'Q', 'P']} answer={[2, 2]} what="trapezium PQRS with PQ = 5 units, PQ // SR" />, ['PQ must be parallel to SR and 5 units long.']),
    s('tools', 'With a protractor', 'TB 5B pp. 125–127', () => (
      <Teach
        title="Side, angle, side, then parallel"
        scene="sky"
        guide={{ who: 'pip', text: 'A set square and ruler draw parallel lines.' }}
        cards={[
          { head: 'parallelogram ABCD', body: 'AB = 5 cm. Draw 50° at B and BC = 3 cm. Draw CD // BA, 5 cm. Join AD.', visual: qfig(quadPts('parallelogram', 50, 5), { kind: 'parallelogram', angles: ['', '', '', '50°'], names: ['C', 'D', 'A', 'B'] }, 9) },
          { head: 'check', body: 'The opposite angle is also 50°; the others are 130°.', visual: eq('50° + 130° = 180°') },
          { head: 'trapezium WXYZ', body: 'WX = XY = 4 cm, ∠WXY = 110°, ∠XWZ = 120°. Draw YZ // XW.', visual: qfig(trapPts(110, 120, 8), { kind: 'trapezium', angles: ['', '', '120°', '110°'], names: ['Y', 'Z', 'W', 'X'] }, 9) },
          { head: 'why parallel?', body: 'A trapezium needs one pair of parallel sides: here YZ // XW.', visual: eq('YZ // XW') },
        ]}
      />
    )),
  ]),
  section(C12, 'around', 'Parallelograms in railings, a rhombus ring, trapeziums in a bridge.', { scene: 'park', sprites: ['gem'] }, [
    s('railing', 'Staircase railings', 'TB 5B p. 128', () => <AskAbout tag="mathematics around us" scene="park" intro="The panels of a staircase railing are parallelograms." visual={<Railing slope={35} labels={{ obtuse: '125°', acute: '?' }} />} qs={[w('One angle is 125°. What is the angle next to it?', '55°', '125°', '35°'), w('What is the angle opposite the 125° angle?', '125°', '55°', '235°'), w('Which sides are parallel?', 'both pairs of opposite sides', 'only the top and bottom', 'none')]} />),
    s('ring', 'A rhombus ring', 'TB 5B p. 128', () => <AskAbout tag="mathematics around us" scene="market" intro="The stone in this ring is cut as a rhombus." visual={qfig(quadPts('rhombus', 70), { kind: 'rhombus', angles: ['110°', '', '', ''], fill: '#a8e6ff' }, 10)} qs={[w('One angle is 110°. What are the other three?', '70°, 110°, 70°', '110°, 110°, 110°', '70°, 70°, 70°'), w('Each side is 6 mm. What is the perimeter?', '24 mm', '12 mm', '36 mm')]} />),
    s('bridge', 'Trapeziums in a bridge', 'TB 5B p. 128', () => <AskAbout tag="mathematics around us" scene="sea" intro="The frame of this bridge is made of trapeziums." visual={<TrussBridge />} qs={[w('A trapezium in the frame has a 60° angle at the bottom. What is the angle above it, at the top?', '120°', '60°', '30°'), w('How many pairs of parallel sides does a trapezium have?', '1', '2', '0')]} />),
  ]),
  section(C12, 'think', 'Is it a trapezium?', { scene: 'class', sprites: ['dice'] }, [
    s('vote', 'Do you agree?', 'TB 5B p. 129', () => <ClaimVote prompt={<>Kai says this four-sided figure is a trapezium.</>} visual={fig(quadSpec([[2, 1], [8, 2.5], [10, 7], [1, 6]], { angles: false }), 11)} claims={[{ who: 'ravi', text: 'Yes: it has four sides, so it is a trapezium.', right: false }, { who: 'jessie', text: 'No: none of its sides are parallel.', right: true }]} why="A trapezium must have one pair of parallel sides. This figure has none." />),
  ]),
  section(C12, 'learnt', 'Properties of a parallelogram, a rhombus and a trapezium.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 5B pp. 129–130', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'bolt', text: 'Parallel sides: angles between them make 180°.' }}
        cards={[
          { head: 'parallelogram', body: 'opposite sides equal and parallel; opposite angles equal', visual: qfig(PARA, { kind: 'parallelogram' }, 8) },
          { head: 'rhombus', body: '4 equal sides; opposite sides parallel; opposite angles equal', visual: qfig(RHOM, { kind: 'rhombus' }, 7) },
          { head: 'trapezium', body: 'one pair of parallel sides; j + n = 180°, k + m = 180°', visual: qfig(trapPts(65, 50), { kind: 'trapezium', angles: ['j', 'k', 'm', 'n'] }, 8) },
          { head: 'the 180° rule', body: 'In all three, the angles between a pair of parallel sides add up to 180°.', visual: eq('a + b = 180°') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 5B p. 130 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: 'In a parallelogram, one angle is 72°. The angle next to it is …', visual: qfig(quadPts('parallelogram', 72), { kind: 'parallelogram', angles: ['?', '', '', '72°'] }, 8), options: ['108°', '72°', '18°'], answer: '108°' },
          { prompt: 'Which has exactly one pair of parallel sides?', visual: eq('?'), options: ['trapezium', 'rhombus', 'parallelogram'], answer: 'trapezium' },
          { prompt: 'A rhombus has a side of 7 cm. Its perimeter is …', visual: qfig(RHOM, { kind: 'rhombus', angles: false }, 7), options: ['28 cm', '14 cm', '49 cm'], answer: '28 cm' },
        ]}
      />
    )),
  ]),
]

const c12Tries: Deck[] = [
  letsTry(C12, 1, 'para', '111', 'Parallelogram', { scene: 'paper', sprites: ['pencil'] },
    [s('a', 'Let’s Try 1', 'TB 5B p. 111', () => <AskAbout tag="parallelogram" scene="paper" intro="WXYZ is a parallelogram." visual={qfig(PARA, { kind: 'parallelogram', names: ['W', 'X', 'Y', 'Z'], angles: false }, 12)} qs={[w('WX = ?', 'ZY', 'XY', 'WZ'), w('WZ = ?', 'XY', 'ZY', 'WX'), w('WX is parallel to …', 'ZY', 'XY', 'WZ'), w('∠ZWX = ?', '∠XYZ', '∠WXY', '∠YZW'), w('∠ZWX + ∠WXY = ?', '180°', '360°', '90°')]} />)],
    [s('m1', 'lab', 'more', () => <QuadLab />)]),
  letsTry(C12, 2, 'rhombus', '114', 'Rhombus', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 2', 'TB 5B p. 114', () => <AskAbout tag="rhombus" scene="paper" intro="PQRS is a rhombus." visual={qfig(RHOM, { kind: 'rhombus', names: ['P', 'Q', 'R', 'S'], angles: ['a', 'b', 'c', 'd'] }, 11)} qs={[w('PQ = QR = RS = ?', 'SP', 'PR', 'QS'), w('PQ is parallel to …', 'SR', 'QR', 'PS'), w('a = ?', 'c', 'b', 'd'), w('b = ?', 'd', 'a', 'c'), w('a + b = ?', '180°', '360°', '90°')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="rhombus" scene="paper" intro="A rhombus has an angle of 64°." visual={qfig(quadPts('rhombus', 64), { kind: 'rhombus', angles: ['', '', '', '64°'] }, 10)} qs={[w('What are the other angles?', '116°, 64°, 116°', '64°, 64°, 64°', '26°, 64°, 26°')]} />)]),
  letsTry(C12, 3, 'trap', '116', 'Trapezium', { scene: 'paper', sprites: ['pencil'] },
    [s('a', 'Let’s Try 3', 'TB 5B p. 116', () => <AskAbout tag="trapezium" scene="paper" intro="ABCD is a trapezium." visual={qfig(trapPts(65, 50), { kind: 'trapezium', angles: false }, 12)} qs={[w('Which sides are parallel?', 'AB and DC', 'AD and BC', 'AC and BD'), w('∠CDA + ∠DAB = ?', '180°', '360°', '90°'), w('∠ABC + ∠BCD = ?', '180°', '360°', '90°')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="trapezium" scene="paper" intro="PQRS is a trapezium with PQ // SR." visual={qfig(trapPts(64, 50), { kind: 'trapezium', angles: ['116°', '', '', '?'], names: ['P', 'Q', 'R', 'S'] }, 12)} qs={[w('∠PSR = ?', '64°', '116°', '244°')]} />)]),
  letsTry(C12, 4, 'unknown', '120', 'Unknown angles', { scene: 'paper', sprites: ['pencil'] },
    [s('a', 'Let’s Try 4', 'TB 5B p. 120', () => <AskAbout tag="unknown angles" scene="paper" intro="Find the unknown angles." visual={(qi) => (qi < 2 ? qfig(quadPts('parallelogram', 118), { kind: 'parallelogram', angles: ['m', '118°', '', 'n'] }, 12) : qi < 4 ? qfig(quadPts('rhombus', 70), { kind: 'rhombus', marks: true, angles: ['', 'y', '', ''], names: ['P', 'Q', 'R', 'S'], diag: [[0, 2]] }, 12) : qfig(trapPts(50, 75), { kind: 'trapezium', angles: ['130°', '?', '75°', ''], names: ['R', 'S', 'T', 'U'] }, 12))} qs={[w('ABCD is a parallelogram; ∠ABC = 118°. Find m.', '62°', '118°', '242°'), w('Find n.', '118°', '62°', '242°'), w('PQRS is a rhombus; ∠RPQ = 55°. Find x (∠PRS).', '55°', '70°', '125°'), w('Find y (∠PQR).', '70°', '55°', '110°'), w('RSTU is a trapezium, RS // UT, ∠SRU = 130° and ∠STU = 75°. Find ∠RST.', '105°', '50°', '75°')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="unknown angles" scene="paper" intro="Trapezium ABCD again." visual={fig(TRAP_Y, 13)} qs={[w('Find ∠CAB.', '32°', '48°', '74°')]} />)]),
]

const c12Tools: Deck[] = [
  tool(C12, 'p5-quadlab', 'Four-sided figures', 'Pick a figure and bend it: its properties are checked live.', 'para', 'paper', ['pencil'], () => <QuadLab />),
]

export const P5_DECKS_B2: Deck[] = [...c10, ...c10Tries, ...c10Tools, ...c11, ...c11Tries, ...c11Tools, ...c12, ...c12Tries, ...c12Tools]
