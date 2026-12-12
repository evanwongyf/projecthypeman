/**
 * Reflection Sheets, pixel style: 25 game-like sheets for younger pupils,
 * built on visual reflection activities (thermometers, traffic lights, comic
 * strips, icebergs, quests). Pixel type and pixel art throughout.
 */
import { card, checks, esc, face, field, head, lines, sprite, type Ctx, type Template, type Theme } from '../kit'
import { svgImg } from '../a4'

const T: Theme = { main: '#3d5a80', dark: '#1d3557', light: '#e8eef6', accent: '#ee6c4d' }
const kick = (c: Ctx, rest: string) => (c.cls ? `${c.cls.toUpperCase()} · ${rest}` : rest)
const who = (c: Ctx) => `<div class="fds" style="grid-template-columns:2.2fr 1fr 1fr">${field('Name', c.name ?? '')}${field('Class', c.cls)}${field('Date')}</div>`
const box = (title: string, n: number, hint = '', cls = 'shadow') => card('', `<div class="cd-h px">${esc(title)}${hint ? ` <em>${esc(hint)}</em>` : ''}</div>${lines(n, 9)}`, cls)
const col = (inner: string, gap = 4) => `<div class="grow fill" style="display:flex;flex-direction:column;gap:${gap}mm">${inner}</div>`
const art = (s: string, size = 16) => sprite(s, T, size)
/** A coloured block with a pixel title, for zones and stages. */
const band = (colour: string, title: string, inner: string, ink = '#fff') =>
  `<div class="cd" style="flex:1 1 auto;border-color:#1d1d1f;padding:0;gap:0;box-shadow:1.2mm 1.2mm 0 #1d1d1f"><div class="px" style="background:${colour};color:${ink};padding:2.4mm 3.5mm;font-size:8.5pt;border-bottom:0.8mm solid #1d1d1f">${title}</div><div style="padding:2.5mm 3.5mm;display:flex;flex-direction:column;gap:1.5mm;flex:1">${inner}</div></div>`
/** 12 × 12 pixel weather icons: k outline, y sun, w cloud, g grey cloud, b rain, z lightning. */
function pix(rows: string[], size = 16): string {
  const col: Record<string, string> = { k: '#1d1d1f', y: '#ffd166', o: '#f4a261', w: '#ffffff', g: '#adb5bd', b: '#3a86ff', z: '#ffd60a' }
  const r: string[] = []
  rows.forEach((row, y) => [...row].forEach((ch, x) => col[ch] && r.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="${col[ch]}"/>`)))
  return svgImg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" shape-rendering="crispEdges">${r.join('')}</svg>`, 'ic', `width:${size}mm;height:${size}mm`)
}
const CLOUD = ['............', '............', '....kkkk....', '...kwwwwk...', '.kkwwwwwwkk.', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', '.kkkkkkkkkk.']
const WEATHER = {
  sun: pix(['.....o......', '.o...o...o..', '..o.kkk.o...', '...kyyyyk...', '..kyyyyyyk..', 'ookyyyyyykoo', '..kyyyyyyk..', '...kyyyyk...', '..o.kkk.o...', '.o...o...o..', '.....o......', '............']),
  cloud: pix([...CLOUD, '............', '............', '............', '............']),
  rain: pix([...CLOUD.map((r) => r.replace(/w/g, 'g')), '..b...b...b.', '.b...b...b..', '..b...b...b.', '............']),
  storm: pix([...CLOUD.map((r) => r.replace(/w/g, 'g')), '.....zz.....', '....zz......', '.....zz.....', '....z.......']),
}

const svg = (body: string, vb: string, style: string) => svgImg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" shape-rendering="crispEdges">${body}</svg>`, '', style)

export const PIXEL_SHEETS: Template[] = [
  {
    key: 'p-thermo',
    name: 'Feelings thermometer',
    note: 'Mark how hot the feelings got: before, during and now.',
    font: 'pixel',
    group: 'Feelings',
    html: (c) => {
      const levels: [string, string, string][] = [
        ['#e5383b', '5 · EXPLODING', 'angry'],
        ['#f4a261', '4 · BOILING', 'frustrated'],
        ['#ffd166', '3 · HOT', 'worried'],
        ['#90be6d', '2 · WARM', 'tired'],
        ['#52b788', '1 · COOL', 'calm'],
      ]
      return `${head(kick(c, 'REFLECT'), 'My Feelings Thermometer', 'Write B (before), D (during) and N (now) on the levels.', art('drop', 18))}${who(c)}
      <div class="grow" style="display:flex;flex-direction:column;gap:2.5mm">${levels
        .map(
          ([col, label, f]) =>
            `<div style="flex:1;display:flex;align-items:center;gap:4mm;border:0.8mm solid #1d1d1f;background:${col};padding:0 4mm;box-shadow:1.2mm 1.2mm 0 #1d1d1f">${face(f, 17)}<b class="px" style="font-size:9pt;flex:1">${label}</b><div style="width:46mm;height:13mm;background:#fff;border:0.6mm solid #1d1d1f"></div></div>`
        )
        .join('')}</div>
      ${box('What made my feelings go up?', 2)}${box('What helped them come down?', 2)}`
    },
  },
  {
    key: 'p-zones',
    name: 'Feelings zones',
    note: 'Four colour zones and the tools that bring me back to green.',
    font: 'pixel',
    group: 'Feelings',
    html: (c) =>
      `${head(kick(c, 'REFLECT'), 'Which Zone Was I In?', 'Circle the zone you were in. Then plan your way back to green.', art('bulb', 18))}${who(c)}
      <div class="g2" style="grid-template-rows:1fr 1fr;flex:0 0 auto;height:96mm">
        ${band('#3a86ff', 'BLUE · SLOW', `<div style="display:flex;gap:2mm">${face('sad', 11)}${face('tired', 11)}${face('lonely', 11)}</div><span class="small">sad, tired, bored, sick</span>`)}
        ${band('#52b788', 'GREEN · READY', `<div style="display:flex;gap:2mm">${face('calm', 11)}${face('happy', 11)}${face('proud', 11)}</div><span class="small">calm, happy, focused, okay</span>`)}
        ${band('#ffd166', 'YELLOW · WOBBLY', `<div style="display:flex;gap:2mm">${face('worried', 11)}${face('excited', 11)}${face('embarrassed', 11)}</div><span class="small">worried, silly, excited, annoyed</span>`, '#1d1d1f')}
        ${band('#e5383b', 'RED · OUT OF CONTROL', `<div style="display:flex;gap:2mm">${face('angry', 11)}${face('scared', 11)}${face('frustrated', 11)}</div><span class="small">angry, scared, yelling, hitting</span>`)}
      </div>
      ${col(`${box('What pushed me into that zone?', 2)}${box('Tools that get me back to green', 2, 'e.g. breathe, walk, water, talk')}${box('Next time I notice I am leaving green, I will…', 2)}`)}`,
  },
  {
    key: 'p-comic',
    name: 'Comic strip: replay it',
    note: 'Four panels: before, what happened, after, and a better ending.',
    font: 'pixel',
    group: 'Story',
    html: (c) => {
      const panel = (n: string, t: string) =>
        `<div class="cd shadow" style="padding:0;gap:0"><div class="px" style="background:var(--m);color:#fff;padding:2mm 3mm;font-size:8pt">${n} · ${t}</div><div style="flex:1;min-height:0;border-bottom:0.6mm dashed #bbb"></div><div style="padding:2mm 3mm">${lines(2, 8)}</div></div>`
      return `${head(kick(c, 'REFLECT'), 'Replay It as a Comic', 'Draw each scene. Write what people said underneath.', art('brush', 18))}${who(c)}
      <div class="grow g2" style="grid-template-rows:1fr 1fr">${panel('1', 'BEFORE')}${panel('2', 'WHAT HAPPENED')}${panel('3', 'AFTER')}${panel('4', 'A BETTER ENDING')}</div>
      ${box('What changed in panel 4?', 2)}`
    },
  },
  {
    key: 'p-traffic',
    name: 'Traffic light reflection',
    note: 'Red: what happened. Yellow: think. Green: my better choice.',
    font: 'pixel',
    group: 'Choices',
    html: (c) => {
      const light = (col: string, word: string, q: string, hint: string, ink = '#fff') =>
        `<div class="xrow" style="flex:1;display:flex;gap:4mm;align-items:stretch"><div style="flex:0 0 30mm;display:grid;place-items:center;background:#1d1d1f;border:0.8mm solid #1d1d1f"><div class="px" style="width:24mm;height:24mm;border-radius:50%;background:${col};color:${ink};display:grid;place-items:center;font-size:8pt">${word}</div></div>${box(q, 3, hint)}</div>`
      return `${head(kick(c, 'REFLECT'), 'Stop · Think · Go', 'Use the traffic light to slow down your thinking.', art('clock', 18))}${who(c)}
      <div class="grow" style="display:flex;flex-direction:column;gap:4mm">
        ${light('#e5383b', 'STOP', 'What happened?', 'Say what you did, not just what others did.')}
        ${light('#ffd166', 'THINK', 'What else could I have done?', 'Think of at least two ideas.', '#1d1d1f')}
        ${light('#52b788', 'GO', 'My better choice for next time', '')}
      </div>`
    },
  },
  {
    key: 'p-rewind',
    name: 'Pause, rewind, replay',
    note: 'A game console: pause the moment, rewind, replay it better, save the lesson.',
    font: 'pixel',
    group: 'Story',
    html: (c) => {
      const btn = (sym: string, t: string, q: string) =>
        `<div class="cd shadow" style="flex:1 1 auto"><div style="display:flex;align-items:center;gap:3mm"><span class="px" style="background:#1d1d1f;color:#fff;padding:1.8mm 3mm;font-size:9pt">${sym}</span><span class="px" style="font-size:9pt;color:var(--dk)">${t}</span></div><div class="small">${q}</div>${lines(2, 9)}</div>`
      return `${head(kick(c, 'REFLECT'), 'Pause · Rewind · Replay', 'Your life is not a game, but you can replay a moment in your head.', art('trophy', 18))}${who(c)}
      ${col(`${btn('❚❚', 'PAUSE', 'Freeze the moment it went wrong. What was happening?')}
      ${btn('◀◀', 'REWIND', 'Go back a little. Where did it really start?')}
      ${btn('▶', 'REPLAY', 'Play it again, the better way. What do you do and say?')}
      ${btn('★', 'SAVE', 'Save what you learnt so you can use it next time.')}`)}`
    },
  },
  {
    key: 'p-quest',
    name: 'Level up quest',
    note: 'The problem as a boss level, power-ups to use, the next mission.',
    font: 'pixel',
    group: 'Choices',
    html: (c) =>
      `${head(kick(c, 'REFLECT'), 'Level Up!', 'Every hero loses a level sometimes. Here is how you beat it next time.', art('trophy', 18))}${who(c)}
      <div class="g2">${box('THE BOSS', 3, 'The problem I faced')}${box('GAME OVER', 3, 'What went wrong')}</div>
      ${card('', `<div class="cd-h px">POWER-UPS I COULD HAVE USED <em>Tick them, and add your own.</em></div>${checks(['Deep breath', 'Walk away', 'Use my words', 'Ask an adult', 'Count to ten', 'Think of the other person'])}${lines(1, 9)}`, 'shadow fix')}
      ${col(`${box('MY NEXT MISSION', 3, 'What I will do next time')}${box('XP EARNED', 2, 'What I learnt from this level')}`)}`,
  },
  {
    key: 'p-steps',
    name: 'Footsteps to make it right',
    note: 'Five footsteps from what happened to putting it right.',
    font: 'pixel',
    group: 'Repair',
    html: (c) => {
      const s = ['Say what I did', 'Think how they feel', 'Say sorry properly', 'Fix what I can', 'Do better next time']
      return `${head(kick(c, 'REFLECT'), 'Footsteps to Make It Right', 'Walk the steps one at a time.', art('shoe', 18))}${who(c)}
      <div class="grow" style="display:flex;flex-direction:column;gap:3mm">${s
        .map(
          (t, i) =>
            `<div class="xrow" style="flex:1;display:flex;gap:4mm;align-items:stretch;margin-left:${(i % 2) * 16}mm"><div style="flex:0 0 auto;display:grid;place-items:center">${art('shoe', 16)}</div>${card('', `<div class="cd-h px">STEP ${i + 1} · ${esc(t.toUpperCase())}</div>${lines(2, 8.5)}`, 'shadow')}</div>`
        )
        .join('')}</div>`
    },
  },
  {
    key: 'p-faces',
    name: 'Feelings faces before, during, after',
    note: 'Circle a face for each moment.',
    font: 'pixel',
    group: 'Feelings',
    html: (c) => {
      const row = (t: string) =>
        `<div class="cd shadow" style="flex:1 1 auto"><div class="cd-h px">${t}</div><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:2mm;justify-items:center">${['happy', 'sad', 'angry', 'scared', 'worried', 'excited', 'calm', 'tired', 'frustrated', 'embarrassed', 'proud', 'lonely']
          .map((f) => `<div class="center">${face(f, 12)}<div style="font-size:8pt">${f}</div></div>`)
          .join('')}</div></div>`
      return `${head(kick(c, 'REFLECT'), 'How Did I Feel?', 'Circle one face in each row. You can circle two if you felt mixed up.')}${who(c)}
      ${col(`${row('BEFORE IT HAPPENED')}${row('WHILE IT WAS HAPPENING')}${row('NOW')}${box('Why did my feelings change?', 2)}`)}`
    },
  },
  {
    key: 'p-body',
    name: 'Body clues map',
    note: 'Where did I feel it in my body? Early warning signs.',
    font: 'pixel',
    group: 'Feelings',
    html: (c) => {
      const px = (x: number, y: number, w: number, h: number) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#1d1d1f" stroke-width="0.6"/>`
      const body = svg(
        `${px(10, 1, 8, 8)}${px(9, 10, 10, 12)}${px(4, 10, 4, 11)}${px(20, 10, 4, 11)}${px(10, 23, 4, 13)}${px(14, 23, 4, 13)}`,
        '0 0 28 37',
        'width:62mm;height:82mm'
      )
      return `${head(kick(c, 'REFLECT'), 'My Body Clues', 'Our bodies warn us before we lose control. Colour where you felt it.', art('heart', 18))}${who(c)}
      <div class="row grow"><div style="flex:0 0 70mm;display:grid;place-items:center;border:0.8mm solid #1d1d1f;box-shadow:1.2mm 1.2mm 0 #1d1d1f">${body}</div>
      ${col(`${card('', `<div class="cd-h px">TICK YOUR CLUES</div>${checks(['Hot or red face', 'Tight fists', 'Fast heartbeat', 'Clenched teeth', 'Tummy ache', 'Tears coming', 'Shaky legs', 'Loud voice'])}`, 'shadow fix')}${box('My first clue was…', 2)}`)}</div>
      ${box('When I notice that clue next time, I will…', 2)}`
    },
  },
  {
    key: 'p-thoughts',
    name: 'Thought bubbles',
    note: 'Swap unhelpful thoughts for helpful ones.',
    font: 'pixel',
    group: 'Thinking',
    html: (c) => {
      const pair = (i: number) =>
        `<div style="flex:1;display:grid;grid-template-columns:1fr 12mm 1fr;align-items:stretch;gap:2mm">${card('', `<div class="cd-h px" style="color:#c1121f">UNHELPFUL ${i}</div>${lines(2, 8.5)}`, 'shadow')}<div class="px" style="display:grid;place-items:center;font-size:14pt">→</div>${card('', `<div class="cd-h px" style="color:#2d6a4f">HELPFUL ${i}</div>${lines(2, 8.5)}`, 'shadow')}</div>`
      return `${head(kick(c, 'REFLECT'), 'Change the Thought', 'What we think changes what we feel and do.', art('chat', 18))}${who(c)}
      ${card('', '<div class="cd-h px">EXAMPLE</div><div class="small">"Everyone is against me." → "One person upset me. My friends are still my friends."</div>', 'soft fix')}
      <div class="grow" style="display:flex;flex-direction:column;gap:4mm">${pair(1)}${pair(2)}${pair(3)}</div>
      ${box('Which helpful thought will I remember?', 2)}`
    },
  },
  {
    key: 'p-iceberg',
    name: 'The iceberg',
    note: 'What people saw above the water, and what was going on underneath.',
    font: 'pixel',
    group: 'Thinking',
    html: (c) => {
      const ice = svg(
        `<rect x="0" y="0" width="60" height="22" fill="#e8eef6"/><rect x="0" y="22" width="60" height="44" fill="#3d5a80"/><path d="M22 22 L27 8 L31 12 L35 4 L40 22 Z" fill="#fff" stroke="#1d1d1f" stroke-width="0.5"/><path d="M8 22 L52 22 L46 46 L36 62 L22 60 L12 44 Z" fill="#a9c4e4" stroke="#1d1d1f" stroke-width="0.5"/>`,
        '0 0 60 66',
        'width:58mm;height:64mm'
      )
      return `${head(kick(c, 'REFLECT'), 'Below the Surface', 'People only see the tip of the iceberg.', art('drop', 18))}${who(c)}
      <div class="row grow"><div style="flex:0 0 60mm;display:grid;place-items:center">${ice}</div>
      ${col(`${box('ABOVE THE WATER', 4, 'What people saw me do and say')}${card('', `<div class="cd-h px">BELOW THE WATER <em>What was going on inside me</em></div>${checks(['I was tired or hungry', 'I felt left out', 'Something happened at home', 'I felt embarrassed', 'I did not understand the work', 'I was worried about something'])}${lines(2, 9)}`, 'shadow')}`)}</div>
      ${box('Who could I tell about what is under the water?', 2)}`
    },
  },
  {
    key: 'p-bridge',
    name: 'Bridge to better',
    note: 'From what happened to a better place, one plank at a time.',
    font: 'pixel',
    group: 'Repair',
    html: (c) =>
      `${head(kick(c, 'REFLECT'), 'Build a Bridge', 'Each plank is a step from where things are to where they should be.', art('house', 18))}${who(c)}
      <div class="g2">${box('THIS SIDE: WHERE THINGS ARE', 3, 'What happened, how people feel')}${box('THAT SIDE: WHERE I WANT TO BE', 3, 'How things will be once it is fixed')}</div>
      <div class="grow" style="display:grid;grid-template-columns:repeat(5,1fr);gap:2mm;align-items:stretch">${[1, 2, 3, 4, 5]
        .map((n) => `<div class="cd shadow" style="background:#c08552;border-color:#5c3d2e;color:#fff;padding:2.5mm"><div class="px" style="font-size:8pt">PLANK ${n}</div><div style="flex:1;background:#fff;border:0.5mm solid #5c3d2e"></div></div>`)
        .join('')}</div>
      ${box('Who can help me cross?', 2)}`,
  },
  {
    key: 'p-toolkit',
    name: 'Calm-down toolkit',
    note: 'Circle the tools to try next time and pick a top three.',
    font: 'pixel',
    group: 'Feelings',
    html: (c) => {
      const tools: [string, string][] = [
        ['Take 5 deep breaths', 'drop'], ['Count to 20', 'clock'], ['Walk away', 'shoe'], ['Get a drink', 'cup'], ['Tell a teacher', 'chat'], ['Squeeze a ball', 'ball'],
        ['Draw it out', 'brush'], ['Read quietly', 'book'], ['Think of a happy place', 'sun'], ['Hug a cushion', 'heart'], ['Listen to calm music', 'note'], ['Write it down', 'pencil'],
      ]
      return `${head(kick(c, 'REFLECT'), 'My Calm-Down Toolkit', 'Circle every tool you would like to try.', art('bag', 18))}${who(c)}
      <div class="g4" style="flex:0 0 auto">${tools.map(([t, s]) => `<div class="cd shadow center" style="align-items:center;padding:2.5mm">${art(s, 13)}<span class="small">${t}</span></div>`).join('')}</div>
      ${col(`${card('', `<div class="cd-h px">MY TOP 3 TOOLS</div>${[1, 2, 3].map((n) => field(`${n}.`)).join('')}`, 'shadow')}${box('Where and when I will use them', 3)}`)}`
    },
  },
  {
    key: 'p-heart',
    name: 'Heart fix-it plan',
    note: 'Who got hurt, how their heart can be mended, and a tick when it is done.',
    font: 'pixel',
    group: 'Repair',
    html: (c) =>
      `${head(kick(c, 'REFLECT'), 'Fix-It Plan', 'When someone is hurt, we can help mend it.', art('heart', 18))}${who(c)}
      <div class="row" style="flex:0 0 60mm"><div style="flex:0 0 60mm;display:grid;place-items:center;border:0.8mm solid #1d1d1f;box-shadow:1.2mm 1.2mm 0 #1d1d1f">${sprite('heart', { ...T, main: '#e5383b' }, 46)}</div>
      ${col(`${box('Whose heart got hurt?', 2)}${box('How did they feel?', 2)}`)}</div>
      ${col(`${card('', `<div class="cd-h px">WAYS TO MEND IT <em>Tick what you will do.</em></div>${checks(['Say sorry and mean it', 'Write a kind note', 'Include them in a game', 'Help them with something', 'Give back what I took', 'Do something kind every day this week'])}`, 'shadow fix')}${box('My own idea', 2)}`)}
      ${field('Done on')}`,
  },
  {
    key: 'p-shoes',
    name: 'In their shoes',
    note: 'Walk in the other person’s shoes: what they saw, felt and needed.',
    font: 'pixel',
    group: 'Empathy',
    html: (c) =>
      `${head(kick(c, 'REFLECT'), 'Walk in Their Shoes', 'Imagine being the other person for a moment.', art('shoe', 18))}${who(c)}
      <div class="grow g2" style="grid-template-rows:auto 1fr 1fr 1fr">
        <div class="center">${art('shoe', 20)}<div class="px" style="font-size:9pt">MY SHOES</div></div>
        <div class="center">${sprite('shoe', { ...T, main: '#ee6c4d' }, 20)}<div class="px" style="font-size:9pt">THEIR SHOES</div></div>
        ${box('What I saw', 3)}${box('What they saw', 3)}
        ${box('What I felt', 3)}${box('What they felt', 3)}
        ${box('What I needed', 3)}${box('What they needed', 3)}
      </div>
      ${box('Now I understand that…', 2)}`,
  },
  {
    key: 'p-hand',
    name: 'Hand of reflection',
    note: 'One prompt for each finger.',
    font: 'pixel',
    group: 'Thinking',
    html: (c) => {
      const fingers: [string, string][] = [
        ['THUMB', 'Something I did well, even today'],
        ['POINTER', 'Something I learnt'],
        ['MIDDLE', 'Something that was hard or went wrong'],
        ['RING', 'Someone I care about who was affected'],
        ['PINKY', 'One small step I will take'],
      ]
      return `${head(kick(c, 'REFLECT'), 'Hand of Reflection', 'Trace your hand in the box, then answer for each finger.', art('hand', 18))}${who(c)}
      <div class="row grow"><div class="dr" style="flex:0 0 66mm;height:auto"><span>trace your hand here</span></div>
      ${col(fingers.map(([f, q]) => card('', `<div class="cd-h px">${f} <em>${q}</em></div>${lines(2, 8.5)}`, 'shadow')).join(''), 3)}</div>`
    },
  },
  {
    key: 'p-weather',
    name: 'Feelings weather report',
    note: 'Sunny, cloudy, rainy or stormy: before, during and after.',
    font: 'pixel',
    group: 'Feelings',
    html: (c) => {
      const w: [string, string][] = [[WEATHER.sun, 'SUNNY'], [WEATHER.cloud, 'CLOUDY'], [WEATHER.rain, 'RAINY'], [WEATHER.storm, 'STORMY']]
      const row = (t: string) =>
        `<div class="cd shadow" style="flex:1 1 auto"><div class="cd-h px">${t}</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3mm">${w.map(([s, l]) => `<div class="center">${s}<div class="px" style="font-size:7pt">${l}</div></div>`).join('')}</div></div>`
      return `${head(kick(c, 'REFLECT'), 'My Weather Report', 'Circle the weather inside you at each time.', art('sun', 18))}${who(c)}
      ${col(`${row('BEFORE')}${row('DURING')}${row('NOW')}${box('What brings the sun back out for me?', 3)}`)}`
    },
  },
  {
    key: 'p-map',
    name: 'Treasure map of a mistake',
    note: 'Four stops on a map to the treasure: the lesson.',
    font: 'pixel',
    group: 'Story',
    html: (c) => {
      const stop = (n: number, t: string, x: number) =>
        `<div class="xrow" style="display:flex;gap:3mm;align-items:stretch;margin-left:${x}mm"><div class="px" style="flex:0 0 12mm;display:grid;place-items:center;background:#ee6c4d;color:#fff;border:0.8mm solid #1d1d1f;font-size:10pt">${n}</div>${card('', `<div class="cd-h px">${t}</div>${lines(2, 8.5)}`, 'shadow')}</div>`
      return `${head(kick(c, 'REFLECT'), 'Treasure Map', 'Follow the path. The treasure is what you learn.', art('key', 18))}${who(c)}
      <div class="grow" style="display:flex;flex-direction:column;justify-content:space-between;gap:3mm;padding:3mm;background:#fdf3d8;border:0.8mm solid #1d1d1f;box-shadow:1.2mm 1.2mm 0 #1d1d1f">
        ${stop(1, 'START: WHERE I WAS', 0)}${stop(2, 'THE WRONG TURN I TOOK', 18)}${stop(3, 'WHO GOT LOST WITH ME', 4)}${stop(4, 'THE BETTER PATH', 20)}
        <div class="xrow" style="display:flex;gap:3mm;align-items:stretch"><div class="px" style="flex:0 0 12mm;display:grid;place-items:center;background:#1d1d1f;color:#ffd166;border:0.8mm solid #1d1d1f;font-size:13pt">X</div>${card('', `<div class="cd-h px">THE TREASURE: WHAT I LEARNT</div>${lines(2, 8.5)}`, 'shadow')}</div>
      </div>`
    },
  },
  {
    key: 'p-wheel',
    name: 'Choice wheel',
    note: 'Eight better choices on a wheel. Circle the one to use next time.',
    font: 'pixel',
    group: 'Choices',
    html: (c) => {
      const opts = ['Walk away', 'Use my words', 'Ask an adult', 'Take turns', 'Breathe', 'Say sorry', 'Ignore it', 'Cool down']
      const cols = ['#3a86ff', '#52b788', '#ffd166', '#f4a261', '#cdb4db', '#8ecae6', '#ffafcc', '#95d5b2']
      const seg = opts
        .map((t, i) => {
          const a0 = (i * Math.PI) / 4 - Math.PI / 2
          const a1 = ((i + 1) * Math.PI) / 4 - Math.PI / 2
          const am = (a0 + a1) / 2
          return `<path d="M50 50 L${50 + 48 * Math.cos(a0)} ${50 + 48 * Math.sin(a0)} A48 48 0 0 1 ${50 + 48 * Math.cos(a1)} ${50 + 48 * Math.sin(a1)} Z" fill="${cols[i]}" stroke="#1d1d1f" stroke-width="0.7"/><text x="${50 + 32 * Math.cos(am)}" y="${51.5 + 32 * Math.sin(am)}" font-family="Pixelify Sans, Arial" font-size="4.6" text-anchor="middle">${t}</text>`
        })
        .join('')
      const wheel = svgImg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${seg}<circle cx="50" cy="50" r="7" fill="#1d1d1f"/></svg>`, '', 'width:118mm;height:118mm')
      return `${head(kick(c, 'REFLECT'), 'My Choice Wheel', 'Spin it in your mind. Which choice would have worked?', art('puzzle', 18))}${who(c)}
      <div style="display:grid;place-items:center;flex:0 0 auto">${wheel}</div>
      ${col(`${box('The choice I made was…', 2)}${box('The choice from the wheel I will use next time, and why', 3)}`)}`
    },
  },
  {
    key: 'p-hero',
    name: 'Self-control superhero',
    note: 'My superpower, my sidekick and my secret signal.',
    font: 'pixel',
    group: 'Choices',
    html: (c) =>
      `${head(kick(c, 'REFLECT'), 'Super Self-Control', 'Every hero has a power to stay in control.', art('star', 18))}${who(c)}
      <div class="row" style="flex:0 0 74mm"><div class="dr" style="flex:0 0 62mm;height:auto"><span>draw yourself as a hero</span></div>
      ${col(`${field('Hero name')}${box('MY SUPERPOWER', 3, 'What I am good at when I stay calm')}`)}</div>
      ${col(`${box('THE VILLAIN', 2, 'The feeling or situation that beats me')}${box('MY SIDEKICK', 2, 'Who helps me, and how')}${box('MY SECRET SIGNAL', 2, 'A sign my teacher and I agree means "time to cool down"')}`)}`,
  },
  {
    key: 'p-seed',
    name: 'Plant a seed',
    note: 'Seed, roots, sprout and flower: growing from a mistake.',
    font: 'pixel',
    group: 'Thinking',
    html: (c) =>
      `${head(kick(c, 'REFLECT'), 'Grow from It', 'Mistakes can be seeds for something good.', art('plant', 18))}${who(c)}
      ${col(
        [
          ['flower', 'THE FLOWER', 'How I will grow and what people will see'],
          ['leaf', 'THE SPROUT', 'What I learnt'],
          ['tree', 'THE ROOTS', 'Why it happened'],
          ['plant', 'THE SEED', 'What happened'],
        ]
          .map(([s, t, h]) => `<div class="xrow" style="flex:1;display:flex;gap:4mm;align-items:stretch"><div style="flex:0 0 22mm;display:grid;place-items:center;border:0.8mm solid #1d1d1f;background:${t === 'THE ROOTS' || t === 'THE SEED' ? '#d9c3a5' : '#e8f5e9'}">${art(s, 16)}</div>${box(t, 2, h)}</div>`)
          .join('')
      )}`,
  },
  {
    key: 'p-pledge',
    name: 'Pixel pledge cards',
    note: 'Two cut-out promise cards to sign: one to keep, one for the teacher.',
    font: 'pixel',
    group: 'Repair',
    html: (c) => {
      const pledge = `<div class="cut" style="flex:1;padding:6mm;display:flex;flex-direction:column;gap:4mm;background:var(--lt);border:1.2mm dashed #9a9a9a">
        <div style="display:flex;align-items:center;gap:4mm">${art('ribbon', 16)}<div class="px" style="font-size:13pt;color:var(--dk)">MY PLEDGE</div></div>
        ${field('I,', c.name ?? '')}<div class="big">promise that from now on I will</div>${lines(2, 10)}
        <div class="big">because I care about</div>${lines(1, 10)}
        <div class="fds" style="grid-template-columns:1fr 1fr">${field('Signed')}${field('Date')}</div></div>`
      return `${head(kick(c, 'REFLECT'), 'Pledge Cards', 'Fill in both. Cut along the dashed lines.', art('ribbon', 18))}
      <div class="grow" style="display:flex;flex-direction:column;gap:6mm">${pledge}${pledge.replace('MY PLEDGE', "TEACHER'S COPY")}</div>`
    },
  },
  {
    key: 'p-stopthinkdo',
    name: 'Stop, think, do',
    note: 'Three big boxes with a problem-solving script.',
    font: 'pixel',
    group: 'Choices',
    html: (c) =>
      `${head(kick(c, 'REFLECT'), 'Stop · Think · Do', 'A plan for the next time a problem starts.', art('bulb', 18))}${who(c)}
      ${box('The problem', 2)}
      ${col(`${band('#e5383b', 'STOP', `<div class="small">How will I stop myself? (freeze, hands down, close my mouth, breathe)</div>${lines(2, 9)}`)}
      ${band('#ffd166', 'THINK', `<div class="small">What are my choices? What will happen with each?</div>${lines(3, 9)}`, '#1d1d1f')}
      ${band('#52b788', 'DO', `<div class="small">Which choice will I do? Then: how did it go?</div>${lines(2, 9)}`)}`)}`,
  },
  {
    key: 'p-recipe',
    name: 'Recipe for making it right',
    note: 'Ingredients and method for fixing a problem.',
    font: 'pixel',
    group: 'Repair',
    html: (c) =>
      `${head(kick(c, 'REFLECT'), 'Recipe for Making It Right', 'Every good fix needs the right ingredients.', art('cake', 18))}${who(c)}
      ${field('Recipe name')}
      ${card('', `<div class="cd-h px">INGREDIENTS <em>Tick the ones you need, add more.</em></div><div class="g2">${checks(['1 honest sorry', '2 cups of listening', 'A spoonful of patience', 'A big kind act'])}${checks(['A pinch of courage', 'Help from an adult', 'Time to calm down', '…………………………'])}</div>`, 'shadow fix')}
      ${col(`${card('', `<div class="cd-h px">METHOD</div><ol class="st">${[1, 2, 3, 4, 5].map((n) => `<li><span class="px">${n}</span><div>${lines(1, 9)}</div></li>`).join('')}</ol>`, 'shadow')}${box('How will I know it turned out well?', 2)}`)}`,
  },
  {
    key: 'p-tracker',
    name: 'Five-day star tracker',
    note: 'A target for each day after an incident, a star for each one met.',
    font: 'pixel',
    group: 'Follow-up',
    html: (c) => {
      const days = ['MON', 'TUE', 'WED', 'THU', 'FRI']
      return `${head(kick(c, 'REFLECT'), 'My Star Week', 'Colour a star each time you meet your target.', art('star', 18))}${who(c)}
      <div class="fds" style="grid-template-columns:1fr">${field('My target')}</div>
      <div class="grow" style="display:grid;grid-template-columns:repeat(5,1fr);gap:3mm">${days
        .map(
          (d) =>
            `<div class="cd shadow" style="padding:2.5mm;align-items:center"><div class="px" style="font-size:9pt;color:var(--dk)">${d}</div><div style="display:flex;flex-direction:column;justify-content:space-evenly;flex:1;gap:2mm;opacity:0.35">${[1, 2, 3, 4].map(() => sprite('star', { ...T, main: '#ffffff', accent: '#ffffff', light: '#ffffff' }, 15)).join('')}</div><div style="width:100%;border-top:0.5mm solid #1d1d1f;padding-top:1.5mm" class="center small">initials</div></div>`
        )
        .join('')}</div>
      <div class="g2">${box('My reward when I reach 15 stars', 2)}${box('What I learnt this week', 2)}</div>`
    },
  },
]

export { T as REFLECT_THEME }
