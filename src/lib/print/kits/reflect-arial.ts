/**
 * Reflection Sheets, plain style: 25 Arial sheets for after an incident or a
 * poor choice, each built on a reflection framework or restorative technique.
 * Black on white, square boxes, room to write.
 */
import { card, checks, esc, field, head, lines, steps, table, type Ctx, type Template } from '../kit'
import { svgImg } from '../a4'

const K = 'REFLECTION'
const kick = (c: Ctx, rest: string) => (c.cls ? `${c.cls.toUpperCase()} · ${rest}` : rest)

/** Name, class and date, with the name and class filled in when given. */
export const who = (c: Ctx, extra: string[] = []) =>
  `<div class="fds" style="grid-template-columns:2.2fr 1fr 1fr${extra.map(() => ' 1fr').join('')}">${field('Name', c.name ?? '')}${field('Class', c.cls)}${field('Date')}${extra.map((x) => field(x)).join('')}</div>`

/** A titled box with writing lines; the hint sits beside the title. */
const box = (title: string, n: number, hint = '', cls = '') => card('', `<div class="cd-h px">${esc(title)}${hint ? ` <em>${esc(hint)}</em>` : ''}</div>${lines(n, 8.5)}`, cls)
const col = (inner: string, gap = 3.5) => `<div class="grow fill" style="display:flex;flex-direction:column;gap:${gap}mm">${inner}</div>`
const sigs = (...who: string[]) => `<div class="fds" style="grid-template-columns:repeat(${who.length},1fr)">${who.map((w) => field(`${w}'s signature`)).join('')}</div>`
const tickRow = (label: string, items: string[]) => `<div class="small"><b>${esc(label)}</b> ${items.map((x) => `<span style="white-space:nowrap;margin-right:3.5mm">☐ ${esc(x)}</span>`).join(' ')}</div>`
const FEEL = ['angry', 'upset', 'embarrassed', 'left out', 'frustrated', 'scared', 'excited', 'bored', 'tired', 'jealous', 'worried', 'hurt']

/** Two equal columns of boxes that share the height. */
const two = (a: string, b: string) => `<div class="g2 grow" style="min-height:0"><div class="fill" style="display:flex;flex-direction:column;gap:3.5mm">${a}</div><div class="fill" style="display:flex;flex-direction:column;gap:3.5mm">${b}</div></div>`

/** A labelled circle diagram (cycles and ripples), drawn as SVG. */
function cycle(n: number, size = 150): string {
  const R = 60
  const pts = Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n
    return [100 + R * Math.cos(a), 100 + R * Math.sin(a)]
  })
  const arrows = pts
    .map(([x, y], i) => {
      const [x2, y2] = pts[(i + 1) % n]
      const mx = (x + x2) / 2
      const my = (y + y2) / 2
      return `<path d="M${x} ${y} Q ${100 + (mx - 100) * 1.35} ${100 + (my - 100) * 1.35} ${x2} ${y2}" fill="none" stroke="#999" stroke-width="1.4" marker-end="url(#a)"/>`
    })
    .join('')
  const nodes = pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="#111" stroke-width="1.6"/><text x="${x}" y="${y + 4}" font-family="Arial" font-size="12" font-weight="700" text-anchor="middle">${i + 1}</text>`).join('')
  return svgImg(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#999"/></marker></defs>${arrows}${nodes}</svg>`,
    '',
    `width:${size / 4}mm;height:${size / 4}mm`
  )
}

export const ARIAL_SHEETS: Template[] = [
  {
    key: 'a-incident',
    name: 'Incident reflection sheet',
    note: 'The standard sheet: what happened, thinking, feeling, who was affected, making it right.',
    font: 'arial',
    group: 'Incident',
    html: (c) =>
      `${head(kick(c, K), 'Incident Reflection Sheet', 'Answer honestly and in full sentences.')}${who(c)}
      <div class="fds" style="grid-template-columns:1fr 1fr 1.4fr">${field('Time')}${field('Place')}${field('Teacher')}</div>
      ${col(`${box('1. What happened?', 3, 'In your own words, from the start.')}
      ${box('2. What were you thinking at the time?', 2)}
      ${card('', `<div class="cd-h px">3. How were you feeling? <em>Tick all that fit, or add your own.</em></div>${tickRow('', FEEL)}${lines(1, 8.5)}`)}
      ${box('4. Who was affected, and how?', 2)}
      ${box('5. What could you have done differently?', 2)}
      ${box('6. What will you do to make things right?', 2)}`)}
      ${sigs('Student', 'Teacher')}`,
  },
  {
    key: 'a-restorative',
    name: 'Restorative questions',
    note: 'The five restorative questions, for the person who caused harm.',
    font: 'arial',
    group: 'Restorative',
    html: (c) =>
      `${head(kick(c, 'RESTORATIVE PRACTICE'), 'Restorative Questions', 'Think about each question before you write.')}${who(c)}
      ${col(
        [
          ['What happened?', 'Describe it as if you were a camera.'],
          ['What were you thinking about at the time?', ''],
          ['What have you thought about since?', ''],
          ['Who has been affected by what you did? In what way?', 'Think beyond the person in front of you.'],
          ['What do you think you need to do to make things right?', ''],
        ]
          .map(([q, h], i) => box(`${i + 1}. ${q}`, 3, h))
          .join('')
      )}${sigs('Student', 'Teacher')}`,
  },
  {
    key: 'a-harmed',
    name: 'Restorative questions (person harmed)',
    note: 'The companion sheet for the person who was hurt.',
    font: 'arial',
    group: 'Restorative',
    html: (c) =>
      `${head(kick(c, 'RESTORATIVE PRACTICE'), 'Your Side of the Story', 'For the person who was hurt or upset. Your voice matters.')}${who(c)}
      ${col(
        [
          ['What did you think when you realised what had happened?', ''],
          ['How have you been feeling since?', ''],
          ['What impact has this had on you and on others?', ''],
          ['What has been the hardest thing for you?', ''],
          ['What do you think needs to happen to make things right?', 'What would help you feel okay again?'],
        ]
          .map(([q, h], i) => box(`${i + 1}. ${q}`, 3, h))
          .join('')
      )}${sigs('Student', 'Teacher')}`,
  },
  {
    key: 'a-done',
    name: 'Done and not done',
    note: 'What I did, what I should have done, what I left undone, what I will do.',
    font: 'arial',
    group: 'Incident',
    html: (c) =>
      `${head(kick(c, K), 'What Was Done, What Was Not', 'Look at your actions, and at what was missing.')}${who(c)}
      <div class="grow g2" style="grid-template-rows:1fr 1fr">
        ${box('What I did', 6, 'The actions I took.')}
        ${box('What I should have done instead', 6)}
        ${box('What I did not do, but should have', 6, 'e.g. tell a teacher, walk away, finish my work')}
        ${box('What I will do next time', 6)}
      </div>
      <div class="g3">${box('Start', 2, 'One thing I will start')}${box('Stop', 2, 'One thing I will stop')}${box('Continue', 2, 'One thing I will keep')}</div>`,
  },
  {
    key: 'a-gibbs',
    name: "Gibbs' reflective cycle",
    note: 'Six stages: description, feelings, evaluation, analysis, conclusion, action plan.',
    font: 'arial',
    group: 'Framework',
    html: (c) =>
      `${head(kick(c, "GIBBS' REFLECTIVE CYCLE"), 'Six Steps to Reflect', 'Go round the cycle one step at a time.', cycle(6, 110))}${who(c)}
      ${col(
        [
          ['Description', 'What happened? Who was there? What did you do?'],
          ['Feelings', 'What were you thinking and feeling, before, during and after?'],
          ['Evaluation', 'What was good and what was bad about what happened?'],
          ['Analysis', 'Why did it happen? What made it go the way it did?'],
          ['Conclusion', 'What else could you have done? What have you learnt?'],
          ['Action plan', 'If it happened again, what would you do?'],
        ]
          .map(([q, h], i) => box(`${i + 1}. ${q}`, 2, h))
          .join('')
      )}`,
  },
  {
    key: 'a-whatsowhat',
    name: 'What? So what? Now what?',
    note: 'Three-question reflection model.',
    font: 'arial',
    group: 'Framework',
    html: (c) =>
      `${head(kick(c, 'THREE-QUESTION MODEL'), 'What? So What? Now What?', 'Describe it, understand it, then act on it.')}${who(c)}
      ${col(`${card('', `<div class="cd-h px">WHAT? <em>What happened? What did I do? What did others do?</em></div>${lines(6, 8.5)}`)}
      ${card('', `<div class="cd-h px">SO WHAT? <em>Why does it matter? Who was affected? What does it say about my choices?</em></div>${lines(6, 8.5)}`)}
      ${card('', `<div class="cd-h px">NOW WHAT? <em>What will I do now, and next time? What help do I need?</em></div>${lines(6, 8.5)}`)}`)}
      ${sigs('Student', 'Teacher')}`,
  },
  {
    key: 'a-star',
    name: 'Situation, trigger, action, result',
    note: 'A STAR-style account of the incident, plus the better action.',
    font: 'arial',
    group: 'Incident',
    html: (c) =>
      `${head(kick(c, K), 'S · T · A · R', 'Break the incident into four parts, then rewrite the action.')}${who(c)}
      ${col(
        [
          ['S — Situation', 'Where were you? What was going on?'],
          ['T — Trigger', 'What happened just before? What set it off?'],
          ['A — Action', 'What exactly did you do and say?'],
          ['R — Result', 'What happened because of your action?'],
          ['A better action', 'What could you have done at the trigger point instead?'],
          ['A better result', 'How might things have turned out then?'],
        ]
          .map(([q, h]) => box(q, 2, h))
          .join('')
      )}`,
  },
  {
    key: 'a-abc',
    name: 'ABC behaviour chain',
    note: 'Antecedent, behaviour, consequence, then a better choice.',
    font: 'arial',
    group: 'Framework',
    html: (c) =>
      `${head(kick(c, 'ABC CHAIN'), 'Antecedent · Behaviour · Consequence', 'Every behaviour has a before and an after.')}${who(c)}
      ${table(['A — What happened before?', 'B — What did I do?', 'C — What happened after?', 'A better choice'], 4, ['25%', '25%', '25%', '25%'], 34)}
      ${col(`${box('What was I trying to get, or to avoid?', 3, 'e.g. attention, a turn, to get out of work, to be left alone')}
      ${box('What can I do when the same "A" happens again?', 3)}`)}`,
  },
  {
    key: 'a-choices',
    name: 'Choices and consequences map',
    note: 'The choice I made and a better choice, each with short- and long-term consequences.',
    font: 'arial',
    group: 'Thinking',
    html: (c) =>
      `${head(kick(c, K), 'Choices and Consequences', 'Every choice leads somewhere. Follow both paths.')}${who(c)}
      ${box('The situation', 2)}
      <div class="grow g2" style="grid-template-rows:auto 1fr 1fr">
        ${card('', '<div class="cd-h px">THE CHOICE I MADE</div>' + lines(2, 8.5), 'soft')}
        ${card('', '<div class="cd-h px">A BETTER CHOICE</div>' + lines(2, 8.5), 'soft')}
        ${box('Consequences right away', 4)}
        ${box('Consequences right away', 4)}
        ${box('Consequences later on', 4)}
        ${box('Consequences later on', 4)}
      </div>
      ${box('Which path would I choose now, and why?', 2)}`,
  },
  {
    key: 'a-timeline',
    name: 'Incident timeline',
    note: 'Before, during and after, minute by minute.',
    font: 'arial',
    group: 'Incident',
    html: (c) =>
      `${head(kick(c, K), 'Incident Timeline', 'Put events in order. Start a little before things went wrong.')}${who(c)}
      ${table(['Time', 'What happened', 'What I did or said', 'How I felt'], 9, ['13%', '37%', '30%', '20%'], 17)}
      ${col(`${box('The moment it could have gone differently was…', 2)}${box('At that moment, I could have…', 2)}`)}`,
  },
  {
    key: 'a-perspectives',
    name: 'Three perspectives',
    note: 'My view, their view and an onlooker’s view.',
    font: 'arial',
    group: 'Empathy',
    html: (c) =>
      `${head(kick(c, 'PERSPECTIVE TAKING'), 'Three Ways of Seeing It', 'The same event looks different to different people.')}${who(c)}
      <div class="grow g3" style="grid-template-rows:auto 1fr 1fr 1fr">
        ${['ME', 'THE OTHER PERSON', 'SOMEONE WATCHING'].map((x) => `<div class="tag center">${x}</div>`).join('')}
        ${['What I saw', 'What they saw', 'What they saw'].map((x) => box(x, 5)).join('')}
        ${['What I thought and felt', 'What they thought and felt', 'What they thought'].map((x) => box(x, 5)).join('')}
        ${['What I needed', 'What they needed', 'What they wish had happened'].map((x) => box(x, 5)).join('')}
      </div>
      ${box('Now that I have looked from all sides, I understand that…', 2)}`,
  },
  {
    key: 'a-apology',
    name: 'Apology planner',
    note: 'The four parts of a real apology, then a draft.',
    font: 'arial',
    group: 'Restorative',
    html: (c) =>
      `${head(kick(c, 'MAKING IT RIGHT'), 'Planning a Real Apology', 'A real apology names the harm and promises change.')}${who(c)}
      ${field('My apology is to')}
      ${col(`${box('1. I am sorry for…', 2, 'Say exactly what you did.')}
      ${box('2. It was wrong because…', 2, 'Show you understand how it hurt.')}
      ${box('3. To make it right, I will…', 2)}
      ${box('4. Next time, I will…', 2)}
      ${box('My apology, written out', 6, 'Put the four parts together in your own words.')}`)}
      ${checks(['I have said it in person or given it in writing', 'I did not add "but…" or blame anyone else'])}`,
  },
  {
    key: 'a-amends',
    name: 'Making amends plan',
    note: 'Each harm, how it will be repaired, by when.',
    font: 'arial',
    group: 'Restorative',
    html: (c) =>
      `${head(kick(c, 'MAKING IT RIGHT'), 'My Plan to Make Amends', 'For each harm, a way to repair it.')}${who(c)}
      ${table(['Who was affected', 'The harm done', 'How I will repair it', 'By when', 'Done'], 7, ['20%', '26%', '32%', '12%', '10%'], 23)}
      ${col(`${box('Who will help me with this plan?', 2)}${box('How will I know things are right again?', 2)}`)}
      ${sigs('Student', 'Teacher')}`,
  },
  {
    key: 'a-agreement',
    name: 'Behaviour agreement',
    note: 'Targets, support from school and home, review dates and signatures.',
    font: 'arial',
    group: 'Follow-up',
    html: (c) =>
      `${head(kick(c, 'AGREEMENT'), 'Behaviour Agreement', 'An agreement between student, teacher and home.')}${who(c, ['Start date'])}
      ${table(['My target', 'What it looks like when I do it', 'How I will remind myself'], 3, ['30%', '40%', '30%'], 22)}
      <div class="g2">${box('How my teacher will help', 3)}${box('How my family will help', 3)}</div>
      ${box('When I meet my targets', 2, 'Recognition')}${box('If I do not meet my targets', 2, 'Next steps')}
      ${table(['Review date', 'How it is going', 'Initials'], 3, ['22%', '60%', '18%'], 11)}
      ${sigs('Student', 'Teacher', 'Parent')}`,
  },
  {
    key: 'a-kolb',
    name: "Kolb's learning cycle",
    note: 'Experience, reflect, conclude, try again.',
    font: 'arial',
    group: 'Framework',
    html: (c) =>
      `${head(kick(c, "KOLB'S CYCLE"), 'Learning from an Experience', 'Do, look back, work it out, try it.', cycle(4, 110))}${who(c)}
      <div class="grow g2" style="grid-template-rows:1fr 1fr">
        ${box('1. The experience', 7, 'What happened?')}
        ${box('2. Looking back', 7, 'What did I notice about myself and others?')}
        ${box('4. Trying it out', 7, 'What will I do differently, and when?')}
        ${box('3. Working it out', 7, 'What does this teach me? What is the pattern?')}
      </div>`,
  },
  {
    key: 'a-whys',
    name: 'Five whys',
    note: 'Dig down to the root cause by asking why five times.',
    font: 'arial',
    group: 'Thinking',
    html: (c) =>
      `${head(kick(c, 'ROOT CAUSE'), 'The Five Whys', 'Keep asking "why?" until you reach the real reason.')}${who(c)}
      ${box('What happened (the problem)', 2)}
      ${col(steps(['Why did it happen?', 'Why was that?', 'Why was that?', 'Why was that?', 'Why was that?'].map((q) => `<b>${q}</b>${lines(2, 8.5)}`)))}
      ${box('The root cause is…', 2)}${box('One thing I can change about the root cause', 2)}`,
  },
  {
    key: 'a-values',
    name: 'Values check',
    note: 'Respect, responsibility, resilience, integrity, care, harmony.',
    font: 'arial',
    group: 'Values',
    html: (c) =>
      `${head(kick(c, 'VALUES'), 'Values Check', 'Which values did my actions show? Which did they miss?')}${who(c)}
      ${box('What happened', 2)}
      ${table(
        ['Value', 'How I showed it', 'How I fell short', 'What I will do'],
        ['Respect', 'Responsibility', 'Resilience', 'Integrity', 'Care', 'Harmony'].map((v) => [`<b>${v}</b>`, '', '', '']),
        ['18%', '27%', '27%', '28%'],
        26
      )}
      ${box('The value I most want to work on is… because…', 2)}`,
  },
  {
    key: 'a-think',
    name: 'Think sheet',
    note: 'A short sheet for time-out: the expectation, the reason, the plan.',
    font: 'arial',
    group: 'Incident',
    html: (c) =>
      `${head(kick(c, K), 'Think Sheet', 'Take a few quiet minutes. Then answer.')}${who(c, ['Lesson'])}
      ${col(`${box('Which class expectation did I not follow?', 2)}
      ${box('Why is that expectation important?', 3)}
      ${box('What was I trying to get, or to avoid?', 2)}
      ${card('', `<div class="cd-h px">Was my choice helpful or hurtful?</div>${tickRow('To me:', ['helpful', 'hurtful'])}${tickRow('To others:', ['helpful', 'hurtful'])}${tickRow('To my learning:', ['helpful', 'hurtful'])}`, 'fix')}
      ${box('What will I do instead when I go back?', 3)}
      ${box('Is there anything my teacher should know?', 2)}`)}
      ${sigs('Student', 'Teacher')}`,
  },
  {
    key: 'a-conflict',
    name: 'Conflict resolution plan',
    note: 'Two sides, I-statements, options and an agreement both sign.',
    font: 'arial',
    group: 'Restorative',
    html: (c) =>
      `${head(kick(c, 'PEER MEDIATION'), 'Solving It Together', 'Each person speaks, the other listens. Then agree a way forward.')}
      ${field('Date')}
      ${two(
        `<div class="tag center">PERSON A</div>${field('Name')}${box('What happened, from my side', 3)}${box('I feel … when … because …', 2)}${box('What I need', 2)}`,
        `<div class="tag center">PERSON B</div>${field('Name')}${box('What happened, from my side', 3)}${box('I feel … when … because …', 2)}${box('What I need', 2)}`
      )}
      ${box('Ideas we came up with', 2)}
      ${box('What we agree to do', 2)}
      ${sigs('Person A', 'Person B', 'Mediator')}`,
  },
  {
    key: 'a-selfrate',
    name: 'Self-rating scale',
    note: 'Rate my conduct 1 to 5 on six behaviours, with evidence.',
    font: 'arial',
    group: 'Follow-up',
    html: (c) =>
      `${head(kick(c, 'SELF-ASSESSMENT'), 'How Did I Do?', '1 = not at all · 3 = sometimes · 5 = all the time. Be honest.')}${who(c, ['Lesson'])}
      ${table(
        ['Behaviour', '1', '2', '3', '4', '5', 'Evidence: what I did'],
        ['I listened when others spoke', 'I followed instructions the first time', 'I used kind words', 'I kept my hands and feet to myself', 'I stayed calm when upset', 'I took responsibility for my actions', 'I stayed on task'].map((b) => [b, '', '', '', '', '', '']),
        ['31%', '5%', '5%', '5%', '5%', '5%', '44%'],
        21
      )}
      ${col(`${box('My strongest area', 2)}${box('The area I will work on, and how', 3)}`)}`,
  },
  {
    key: 'a-smart',
    name: 'SMART goal after an incident',
    note: 'Turn the lesson into a specific, measurable goal.',
    font: 'arial',
    group: 'Follow-up',
    html: (c) =>
      `${head(kick(c, 'GOAL SETTING'), 'My SMART Goal', 'A goal that is clear enough to check.')}${who(c)}
      ${box('What happened, in one sentence', 1)}
      ${col(
        [
          ['S — Specific', 'Exactly what will I do?'],
          ['M — Measurable', 'How will I and others see it?'],
          ['A — Achievable', 'Why can I do this? What help do I need?'],
          ['R — Relevant', 'How does this stop the incident happening again?'],
          ['T — Time-bound', 'By when? When will we check?'],
        ]
          .map(([q, h]) => box(q, 2, h))
          .join('')
      )}
      ${box('My goal in one sentence', 1)}${sigs('Student', 'Teacher')}`,
  },
  {
    key: 'a-report',
    name: 'Daily report card',
    note: 'Three targets rated each period, with teacher initials and a parent signature.',
    font: 'arial',
    group: 'Follow-up',
    html: (c) =>
      `${head(kick(c, 'MONITORING'), 'Daily Report Card', '2 = met · 1 = partly · 0 = not yet. The teacher of each lesson fills in a row.')}${who(c)}
      <div class="fds" style="grid-template-columns:1fr 1fr 1fr">${field('Target 1')}${field('Target 2')}${field('Target 3')}</div>
      ${table(['Lesson', 'Subject', 'T1', 'T2', 'T3', 'Comment', 'Initials'], Array.from({ length: 9 }, (_, i) => [`${i + 1}`, '', '', '', '', '', '']), ['9%', '17%', '7%', '7%', '7%', '41%', '12%'], 16)}
      <div class="fds" style="grid-template-columns:1fr 1fr">${field('Total today', '      / 54')}${field('Goal', '      / 54')}</div>
      ${box('Comment from home', 2)}${sigs('Teacher', 'Parent')}`,
  },
  {
    key: 'a-ripple',
    name: 'Ripple effect',
    note: 'How one action spread to friends, class, teachers and family.',
    font: 'arial',
    group: 'Empathy',
    html: (c) => {
      const rings = ['Family', 'Teachers', 'Class', 'Friends', 'Me']
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${rings.map((_, i) => `<circle cx="100" cy="100" r="${96 - i * 19}" fill="${i % 2 ? '#fff' : '#f2f2f2'}" stroke="#111" stroke-width="1.2"/>`).join('')}${rings.map((r, i) => `<text x="100" y="${i === 4 ? 104 : 17 + i * 19}" font-family="Arial" font-size="9.5" font-weight="700" text-anchor="middle">${r.toUpperCase()}</text>`).join('')}</svg>`
      return `${head(kick(c, 'RIPPLE EFFECT'), 'The Ripple Effect', 'Like a stone in a pond, one action spreads outwards.')}${who(c)}
      ${box('The stone: what I did', 2)}
      <div class="row grow" style="align-items:center"><div style="flex:0 0 78mm;display:grid;place-items:center">${svgImg(svg, '', 'width:76mm;height:76mm')}</div>
      <div class="fill" style="display:flex;flex-direction:column;gap:3mm;align-self:stretch">${['Me', 'My friends', 'My class', 'My teachers', 'My family'].map((r) => box(`How it affected ${r === 'Me' ? 'me' : r.toLowerCase()}`, 2)).join('')}</div></div>
      ${box('A positive ripple I can start instead', 2)}`
    },
  },
  {
    key: 'a-growth',
    name: 'Growth mindset reflection',
    note: 'Fixed thoughts about the mistake, turned into growth thoughts.',
    font: 'arial',
    group: 'Thinking',
    html: (c) =>
      `${head(kick(c, 'GROWTH MINDSET'), 'Learning from a Mistake', 'A mistake is information, not a label.')}${who(c)}
      ${box('The mistake I made', 2)}
      ${table(['A fixed thought I had', 'A growth thought instead'], [['e.g. "I always get into trouble."', 'e.g. "I made a poor choice today. I can make a better one tomorrow."'], ['', ''], ['', ''], ['', '']], ['50%', '50%'], 19)}
      ${col(`${box('What this mistake taught me', 3)}${box('A strength I can use to do better', 2)}${box('Who can help me, and how', 2)}`)}`,
  },
  {
    key: 'a-home',
    name: 'Home-school reflection',
    note: 'Student reflection sent home for a parent comment and signature.',
    font: 'arial',
    group: 'Follow-up',
    html: (c) =>
      `${head(kick(c, 'HOME AND SCHOOL'), 'Home-School Reflection', 'Please read with your child, add a comment, sign and return.')}${who(c)}
      ${card('', `<div class="cd-h px">FOR THE STUDENT</div>${box('What happened', 3)}${box('What I have learnt', 2)}${box('What I will do from now on', 2)}`, 'fix')}
      ${card('', `<div class="cd-h px">FROM THE TEACHER</div>${lines(3, 8.5)}`, 'fix')}
      ${card('', `<div class="cd-h px">FROM HOME <em>Your comments, and anything the school should know</em></div>${lines(4, 8.5)}`)}
      ${tickRow('', ['I have talked about this with my child', 'I would like a call from the teacher'])}
      ${sigs('Student', 'Teacher', 'Parent')}`,
  },
]
