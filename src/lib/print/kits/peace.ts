/** Peace Corner Kit: a calm-down corner, from the sign on the wall to the reflection slip. */
import { bullets, card, checks, clsLine, cuts, draw, esc, face, FEELINGS, field, fields, head, icon, lines, poster, sprite, steps, table, type Kit } from '../kit'

const T = { main: '#0f8b8d', dark: '#06474a', light: '#e0f4f3', accent: '#ffd166' }
const K = 'PEACE CORNER'
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const BREATHS: [string, string, string[]][] = [
  ['Square Breathing', 'star', ['Breathe in for 4', 'Hold for 4', 'Breathe out for 4', 'Hold for 4', 'Go round the square 4 times']],
  ['Flower and Candle', 'flower', ['Hold up one finger as a flower', 'Smell the flower: breathe in slowly', 'Your finger is now a candle', 'Blow it out gently', 'Repeat 5 times']],
  ['Balloon Belly', 'ball', ['Hands on your tummy', 'Breathe in: fill your belly like a balloon', 'Breathe out: let the balloon go flat', 'Repeat 5 times slowly']],
  ['Starfish Hand', 'hand', ['Spread one hand like a starfish', 'Trace up a finger: breathe in', 'Trace down: breathe out', 'Do all five fingers']],
  ['Snake Breath', 'leaf', ['Breathe in through your nose', 'Breathe out with a long "ssss"', 'Make the hiss as long as you can', 'Repeat 4 times']],
  ['Bunny Sniffs', 'cat', ['Take three quick sniffs in', 'Then one long breath out', 'Repeat 4 times', 'Feel your body slow down']],
]

const CHOICES: [string, string][] = [
  ['Breathe slowly', 'drop'], ['Squeeze a stress ball', 'ball'], ['Draw how I feel', 'brush'],
  ['Count to 20', 'clock'], ['Drink some water', 'cup'], ['Read a book', 'book'],
  ['Hug a cushion', 'heart'], ['Stretch my body', 'shoe'], ['Talk to my teacher', 'chat'],
]

const SELF_TALK = [
  'I can calm my body down.', 'This feeling will pass.', 'I can try again.', 'Mistakes help me learn.', 'I am safe right now.', 'I can ask for help.',
  'One step at a time.', 'I am doing my best.', 'I can choose what to do next.', 'It is okay to feel this way.', 'Breathe in, breathe out.', 'I am brave.',
]

export const PEACE: Kit = {
  key: 'peace',
  name: 'Peace Corner Kit',
  blurb: 'Everything for a calm-down corner: signs, feelings charts, breathing cards, choice boards, reflection slips, a sign-in log and guides for teachers and parents.',
  theme: T,
  motif: 'leaf',
  templates: [
    {
      key: 'sign',
      name: 'Corner sign',
      note: 'Big sign for the wall above the corner.',
      html: (c) => `<div class="grow fill" style="display:flex;flex-direction:column;justify-content:center;align-items:center;gap:8mm;border:2mm solid var(--dk);background:var(--lt);box-shadow:2mm 2mm 0 var(--dk)">
        <div class="px muted">${esc(clsLine(c, 'WELCOME TO THE'))}</div>
        ${poster('PEACE', 48)}${poster('CORNER', 48)}
        <div style="display:flex;gap:6mm">${sprite('leaf', T, 36)}${sprite('heart', T, 36)}${sprite('drop', T, 36)}</div>
        <div class="big center" style="font-family:'Pixelify Sans';font-size:22pt;padding:0 15mm">A quiet place to calm down,<br>feel better and come back ready.</div>
      </div>`,
    },
    {
      key: 'rules',
      name: 'How to use the corner',
      note: 'Four steps and corner rules.',
      html: (c) => `${head(clsLine(c, K), 'How to use the Peace Corner', 'Come, calm, check, come back.', sprite('leaf', T, 18))}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:5mm">
        ${steps([
          '<b class="big">Come</b><br>Ask or signal your teacher, then come quietly to the corner.',
          '<b class="big">Choose</b><br>Pick one calm-down tool from the choice board.',
          '<b class="big">Calm</b><br>Use it for up to 5 minutes. Turn the sand timer if there is one.',
          '<b class="big">Check</b><br>Point to how you feel now on the feelings chart.',
          '<b class="big">Come back</b><br>Tidy up, fill a reflection slip if needed, and return to your seat.',
        ])}
        ${card('CORNER RULES', checks(['One person at a time (or two with permission)', 'Use quiet voices or no voice', 'Be gentle with the tools', 'Leave the corner tidy for the next person', 'The corner is for calming, not for playing']), 'soft shadow')}
        </div>`,
    },
    {
      key: 'feelings',
      name: 'Feelings chart',
      note: '12 pixel faces with names.',
      html: (c) => `${head(clsLine(c, K), 'How am I feeling?', 'Point to the face that matches you.')}
        <div class="grow g3" style="grid-template-rows:repeat(4,1fr)">${FEELINGS.map((f) => `<div class="cd center" style="align-items:center;justify-content:center">${face(f, 30)}<b class="big">${cap(f)}</b></div>`).join('')}</div>`,
    },
    {
      key: 'thermo',
      name: 'Feelings thermometer',
      note: 'Four zones, from calm to boiling, with body signs.',
      html: (c) => {
        const z: [string, string, string, string[]][] = [
          ['#e5383b', 'BOILING', 'angry', ['I want to shout or hit', 'My face is hot', 'I cannot think clearly']],
          ['#f4a261', 'HOT', 'frustrated', ['My fists or jaw are tight', 'My heart is fast', 'I feel grumpy']],
          ['#ffd166', 'WARM', 'worried', ['I feel wiggly or worried', 'It is hard to focus', 'Small things bother me']],
          ['#52b788', 'COOL', 'calm', ['My body feels relaxed', 'I can listen and learn', 'I feel ready']],
        ]
        return `${head(clsLine(c, K), 'My feelings thermometer', 'Where am I right now? What does my body tell me?')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:3mm">${z.map(([col, name, f, signs]) => `<div class="row" style="flex:1"><div style="flex:0 0 38mm;background:${col};border:0.8mm solid #1d1d1f;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2mm">${face(f, 18)}<span class="px" style="font-size:9pt">${name}</span></div><div class="cd" style="justify-content:center">${bullets(signs)}</div></div>`).join('')}</div>
        <div class="foot">Cool down from the top: breathe, move, talk, rest.</div>`
      },
    },
    {
      key: 'square',
      name: 'Square breathing poster',
      note: 'Trace the square with your finger.',
      html: (c) => `${head(clsLine(c, K), 'Square breathing', 'Trace the square with your finger. Go round 4 times.')}
        <div class="grow" style="display:grid;place-items:center">
          <div style="position:relative;width:140mm;height:140mm;border:3mm solid var(--m);background:var(--lt)">
            <span class="px" style="position:absolute;top:-11mm;left:0;right:0;text-align:center;font-size:13pt">BREATHE IN 4 →</span>
            <span class="px" style="position:absolute;right:-12mm;top:0;bottom:0;writing-mode:vertical-rl;text-align:center;font-size:13pt">HOLD 4 ↓</span>
            <span class="px" style="position:absolute;bottom:-11mm;left:0;right:0;text-align:center;font-size:13pt">← BREATHE OUT 4</span>
            <span class="px" style="position:absolute;left:-12mm;top:0;bottom:0;writing-mode:vertical-rl;transform:rotate(180deg);text-align:center;font-size:13pt">HOLD 4 ↑</span>
            <div style="position:absolute;inset:0;display:grid;place-items:center">${sprite('star', T, 50)}</div>
          </div>
        </div>`,
    },
    {
      key: 'breaths',
      name: 'Breathing cards (6)',
      note: 'Six techniques to cut out.',
      html: (c) => `${head(clsLine(c, K), 'Breathing cards', 'Cut out and keep in the corner basket.')}
        ${cuts(2, 3, BREATHS.map(([n, m, s], i) => `<div style="display:flex;align-items:center;gap:3mm">${icon(m, 80 + i, 12)}<b class="big">${esc(n)}</b></div>${steps(s.map(esc))}`))}`,
    },
    {
      key: 'choice',
      name: 'Calm-down choice board',
      note: 'Nine choices with pictures.',
      html: (c) => `${head(clsLine(c, K), 'My calm-down choices', 'Pick one. Try it for a few minutes.')}
        <div class="grow g3" style="grid-template-rows:repeat(3,1fr)">${CHOICES.map(([n, m], i) => `<div class="cd shadow center" style="align-items:center;justify-content:center;gap:3mm">${icon(m, 100 + i, 30)}<b class="big">${esc(n)}</b></div>`).join('')}</div>`,
    },
    {
      key: 'ground',
      name: '5-4-3-2-1 grounding',
      note: 'Senses poster for big worries.',
      html: (c) => {
        const s: [number, string, string][] = [[5, 'things I can SEE', 'bulb'], [4, 'things I can FEEL', 'hand'], [3, 'things I can HEAR', 'note'], [2, 'things I can SMELL', 'flower'], [1, 'thing I can TASTE', 'apple']]
        return `${head(clsLine(c, K), '5 · 4 · 3 · 2 · 1', 'When worries feel big, notice what is around you.')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:3mm">${s.map(([n, t, m], i) => `<div class="cd shadow" style="flex:1;flex-direction:row;align-items:center;gap:6mm"><span class="px" style="font-size:30pt;color:var(--m);width:22mm;text-align:center">${n}</span>${icon(m, 120 + i, 18)}<b style="font-size:18pt">${t}</b></div>`).join('')}</div>`
      },
    },
    {
      key: 'body',
      name: 'My body signals',
      note: 'Spot the early signs of big feelings.',
      html: (c) => `${head(clsLine(c, K), 'My body signals', 'Big feelings show up in our bodies first. Tick what happens to you.')}
        <div class="grow row"><div class="cd soft" style="flex:0 0 70mm;align-items:center;justify-content:center">${face('frustrated', 50)}<div class="muted center">When I start to feel upset…</div></div>
        <div class="cd">${checks(['My face gets hot or red', 'My heart beats fast', 'My hands make fists', 'My tummy feels funny', 'My jaw or shoulders get tight', 'I want to cry', 'I breathe fast', 'I want to run away', 'My voice gets loud', 'I cannot sit still'])}<div style="margin-top:3mm">${field('Something else:')}</div></div></div>
        ${card('WHEN I NOTICE MY SIGNALS, I WILL', lines(3))}`,
    },
    {
      key: 'starters',
      name: '"I feel" cards (8)',
      note: 'Sentence starters for talking about feelings.',
      html: (c) => `${head(clsLine(c, K), 'I can say how I feel', 'Cut out. Use them to talk to a friend or teacher.')}
        ${cuts(2, 4, [
          ['I feel… because…', 'happy'], ['I felt upset when…', 'sad'], ['I need help with…', 'worried'], ['Can I have some time to…', 'calm'],
          ['It hurt my feelings when…', 'sad'], ['I am worried about…', 'worried'], ['Next time I can…', 'proud'], ['I would feel better if…', 'calm'],
        ].map(([s, f]) => `<div style="display:flex;align-items:center;gap:3mm;height:100%">${face(f, 16)}<b style="font-size:15pt">${esc(s)}</b></div>`))}`,
    },
    {
      key: 'reflect',
      name: 'Reflection slips (4)',
      note: 'Back-to-class slips, four per page.',
      html: (c) => `${head(clsLine(c, K), 'Ready to go back', 'Fill in before you return to your seat.')}
        ${cuts(2, 2, Array.from({ length: 4 }, () => `${fields('Name', 'Date')}<div class="small"><b>I came because I felt:</b></div><div style="display:flex;gap:2mm;justify-content:space-between">${['angry', 'sad', 'worried', 'frustrated', 'tired'].map((f) => `<span class="center small">${face(f, 11)}<br>${f}</span>`).join('')}</div><div class="small"><b>I tried:</b></div>${lines(1, 7)}<div class="small"><b>Now I feel:</b> ${['calm', 'happy', 'worried'].map((f) => face(f, 9)).join(' ')}</div><div class="small"><b>Next I will:</b></div>${lines(1, 7)}`))}`,
    },
    {
      key: 'log',
      name: 'Corner sign-in log',
      note: 'Track visits and what helped.',
      html: (c) => `${head(clsLine(c, K), 'Peace Corner log', 'Write in when you come and when you leave.')}
        <div class="grow">${table(['Date', 'Name', 'Time in', 'Feeling', 'What I tried', 'Time out'], 18, ['20mm', '36mm', '17mm', '24mm', '', '17mm'], 11)}</div>`,
    },
    {
      key: 'size',
      name: 'Size of the problem',
      note: 'Small, medium or big problem chart.',
      html: (c) => {
        const r: [string, string, string, string][] = [
          ['#52b788', 'SMALL', 'I can solve it myself', 'Someone took my seat · I lost my eraser · I lost a game'],
          ['#ffd166', 'MEDIUM', 'I may need a friend or teacher', 'A friend is not talking to me · I do not understand the work · I broke something'],
          ['#e5383b', 'BIG', 'I need an adult NOW', 'Someone is hurt · Someone is unsafe · I am being bullied'],
        ]
        return `${head(clsLine(c, K), 'How big is my problem?', 'Match the size of my reaction to the size of the problem.')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">${r.map(([col, n, d, e]) => `<div class="row" style="flex:1"><div style="flex:0 0 42mm;background:${col};border:0.8mm solid #1d1d1f;display:grid;place-items:center"><span class="px" style="font-size:12pt">${n}</span></div><div class="cd" style="justify-content:center"><b class="big">${d}</b><span class="muted">e.g. ${e}</span></div></div>`).join('')}</div>
        ${card('MY PROBLEM IS', `${lines(1)}<div class="small">Size: ☐ small &nbsp; ☐ medium &nbsp; ☐ big</div>`)}`
      },
    },
    {
      key: 'selftalk',
      name: 'Self-talk cards (12)',
      note: 'Kind things to say to yourself.',
      html: (c) => `${head(clsLine(c, K), 'Kind words for me', 'Cut out. Read one to yourself when you feel upset.')}
        ${cuts(3, 4, SELF_TALK.map((s, i) => `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2mm;height:100%;text-align:center">${icon(['heart', 'star', 'sun', 'leaf'][i % 4], 140 + i, 11)}<b style="font-size:13pt">${esc(s)}</b></div>`))}`,
    },
    {
      key: 'stretch',
      name: 'Stretch cards (6)',
      note: 'Gentle movement for wiggly bodies.',
      html: (c) => `${head(clsLine(c, K), 'Stretch and reset', 'Move slowly. Breathe while you stretch.')}
        ${cuts(2, 3, [
          ['Tall Tree', 'tree', 'Stand tall, arms up like branches. Sway slowly for 5 breaths.'],
          ['Turtle Shell', 'umbrella', 'Kneel and curl forward, arms by your sides. Rest for 5 breaths.'],
          ['Shoulder Rolls', 'shirt', 'Roll your shoulders back 5 times, then forward 5 times.'],
          ['Wall Push', 'door', 'Push against a wall for 10 seconds. Let go and relax.'],
          ['Butterfly', 'bird', 'Sit, soles of feet together, flap your knees gently.'],
          ['Shake It Out', 'star', 'Shake your hands, arms and legs for 10 seconds. Stand still.'],
        ].map(([n, m, d], i) => `<div style="display:flex;align-items:center;gap:3mm">${icon(m, 160 + i, 14)}<b class="big">${n}</b></div><div style="font-size:13pt">${d}</div>`))}`,
    },
    {
      key: 'plan',
      name: 'My calm plan',
      note: 'Personal plan for each pupil.',
      html: (c) => `${head(clsLine(c, K), 'My calm plan', 'Knowing my plan helps me before feelings get too big.')}
        ${fields('Name', 'Class')}
        <div class="g2 grow">
          ${card('THINGS THAT UPSET ME', lines(4))}
          ${card('MY EARLY WARNING SIGNS', lines(4))}
          ${card('MY TOP 3 CALM-DOWN TOOLS', `<div>1.</div>${lines(1)}<div>2.</div>${lines(1)}<div>3.</div>${lines(1)}`)}
          ${card('PEOPLE WHO CAN HELP ME', lines(4))}
        </div>
        ${card('MY SIGNAL TO MY TEACHER', `${lines(1)}<div class="muted">e.g. a card on my desk, a thumbs-down, a quiet word</div>`)}`,
    },
    {
      key: 'better',
      name: 'Things that help me',
      note: 'Draw-and-write page for younger pupils.',
      html: (c) => `${head(clsLine(c, K), 'Things that make me feel better', 'Draw and write four things that help you.')}
        <div class="grow g2" style="grid-template-rows:1fr 1fr">${Array.from({ length: 4 }, () => `<div class="cd">${draw('draw it', 70)}${lines(2, 8)}</div>`).join('')}</div>`,
    },
    {
      key: 'kindness',
      name: 'Helping a friend calm down',
      note: 'What to do when a friend is upset.',
      html: (c) => `${head(clsLine(c, K), 'When a friend is upset', 'How I can help, kindly and safely.')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">
        ${steps(['<b>Notice.</b> Look for signs: crying, quiet, angry face.', '<b>Ask.</b> "Are you okay? Do you want some space or company?"', '<b>Listen.</b> Let them talk. Do not laugh or tell others.', '<b>Offer.</b> Suggest the Peace Corner or a calm tool.', '<b>Get help.</b> Tell an adult if they are hurt, unsafe or very upset.'])}
        <div class="g2">${card('KIND THINGS TO SAY', bullets(['"I\'m here for you."', '"Do you want to talk?"', '"Take your time."', '"Let\'s find the teacher together."']), 'soft')}${card('THINGS NOT TO DO', bullets(['Laugh or tease', 'Crowd around', 'Tell them to "stop crying"', 'Share their story without asking']), 'soft')}</div>
        </div>`,
    },
    {
      key: 'guide',
      name: 'Teacher guide',
      note: 'Set-up, routines and when to escalate.',
      html: (c) => `${head(clsLine(c, 'TEACHER GUIDE'), 'Setting up the Peace Corner', 'A calm space works best when it is taught, practised and kept consistent.')}
        <div class="g2 grow">
          ${card('WHAT TO PUT IN IT', bullets(['A cushion or bean bag', 'Feelings chart and thermometer', 'Breathing and stretch cards', 'Stress ball, sand timer, paper and crayons', 'Reflection slips and a pencil', 'A few calm books']))}
          ${card('TEACH IT FIRST', bullets(['Model each tool when everyone is calm', 'Role-play using the corner', 'Agree a signal for "I need the corner"', 'Practise for a week before relying on it']))}
          ${card('DURING USE', bullets(['Keep visits to about 5 minutes', 'Check in quietly; no lecture', 'It is a tool, not a punishment', 'Praise pupils for choosing to calm down']))}
          ${card('ESCALATE WHEN', bullets(['A pupil is unsafe to self or others', 'Visits become very frequent', 'You notice signs of distress at home', 'Follow your school\'s counselling and safeguarding steps']))}
        </div>`,
    },
    {
      key: 'parents',
      name: 'Letter to parents',
      note: 'Introduces the corner to families.',
      html: (c) => `${head(clsLine(c, 'NOTE TO PARENTS'), 'Our class Peace Corner')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:3.5mm;font-size:12.5pt;line-height:1.5">
        <p>Dear Parents and Guardians,</p>
        <p>Our class${c.cls ? ` (${esc(c.cls)})` : ''} has set up a <b>Peace Corner</b>: a quiet space where pupils can go for a few minutes to calm down when they feel upset, worried or overwhelmed.</p>
        <p>In the corner, pupils use simple tools such as slow breathing, stretching, drawing and a feelings chart. Then they return to class ready to learn. It is <b>not a punishment</b>. It helps children notice and manage their feelings, which is an important life skill.</p>
        <p><b>How you can help at home:</b></p>
        ${bullets(['Ask your child to show you "square breathing" or "flower and candle"', 'Name feelings together: "You look frustrated. Shall we take a breath?"', 'Create a small calm spot at home with a cushion and a book'])}
        <p>Thank you for your support. Please contact me if you have any questions.</p>
        <div class="g2" style="margin-top:auto">${field('Teacher')}${field('Date')}</div>
        </div>`,
    },
  ],
}
