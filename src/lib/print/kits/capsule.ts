/** Time Capsule Kit: pupils record who they are now and open it at the end of the year (or later). */
import { bullets, card, clsLine, draw, esc, field, fields, head, icon, lines, poster, sprite, table, type Kit } from '../kit'

const T = { main: '#6c4ab6', dark: '#33206b', light: '#efe9fb', accent: '#ffc94d' }
const K = 'TIME CAPSULE'

export const CAPSULE: Kit = {
  key: 'capsule',
  name: 'Time Capsule Kit',
  blurb: 'Pupils capture who they are today (portraits, favourites, goals, predictions and a letter to their future self) to seal now and open at the end of the year.',
  theme: T,
  motif: 'gift',
  templates: [
    {
      key: 'cover',
      name: 'Capsule cover',
      note: 'Front page of each pupil\'s capsule.',
      html: (c) => `<div class="grow fill" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7mm;border:2mm solid var(--dk);background:var(--lt);box-shadow:2mm 2mm 0 var(--dk);padding:12mm">
        <div class="px muted">${esc(clsLine(c, 'SEALED FOR THE FUTURE'))}</div>
        ${poster('MY TIME', 44)}${poster('CAPSULE', 44)}
        <div style="display:flex;gap:5mm">${sprite('gift', T, 30)}${sprite('clock', T, 30)}${sprite('star', T, 30)}</div>
        <div style="width:100%;display:grid;gap:5mm;font-size:15pt">${field('Made by')}${field('Sealed on')}${field('Do not open until')}</div>
        <div class="px" style="font-size:9pt;color:var(--dk)">★ TOP SECRET ★</div>
      </div>`,
    },
    {
      key: 'about',
      name: 'All about me now',
      note: 'Basic facts: age, class, height and more.',
      html: (c) => `${head(clsLine(c, K), 'All about me right now', 'Fill in the facts about you today.', sprite('smile', T, 18))}
        <div class="grow" style="display:grid;gap:5.5mm;align-content:start;font-size:13pt">
        ${['My full name', 'I am ___ years old', 'My class', 'My teacher', 'My best subject', 'My hardest subject', 'I live in', 'I get to school by', 'My hobbies', 'My nickname', 'I am really good at', 'I would like to be better at', 'Something that made me laugh this week', 'Three words to describe me'].map((l) => field(l)).join('')}
        </div>`,
    },
    {
      key: 'portrait',
      name: 'Self-portrait',
      note: 'Draw yourself now.',
      html: (c) => `${head(clsLine(c, K), 'This is me!', 'Draw yourself today: your face, hair, clothes and smile.')}
        <div class="grow" style="border:2.5mm solid var(--m);box-shadow:inset 0 0 0 1.4mm #fff,inset 0 0 0 2mm var(--dk);display:grid;place-items:center;color:#bbb">my self-portrait</div>
        ${fields('Name', 'Age', 'Date')}`,
    },
    {
      key: 'hand',
      name: 'Hand trace',
      note: 'Trace your hand to compare later.',
      html: (c) => `${head(clsLine(c, K), 'My hand today', 'Trace your hand. When you open the capsule, trace it again on top and see how much you grew!')}
        <div class="grow row"><div class="cd" style="flex:3">${draw('trace your hand here', 200)}</div>
        <div style="flex:1;display:flex;flex-direction:column;gap:4mm">${card('ON EACH FINGER, WRITE', bullets(['A friend', 'A food I love', 'A place I like', 'A hobby', 'A wish']), 'soft')}${card('HAND SPAN', `${field('Now', 'cm')}${field('Later', 'cm')}`)}</div></div>`,
    },
    {
      key: 'measure',
      name: 'Measure me',
      note: 'Height, arm span, foot, then and later.',
      html: (c) => `${head(clsLine(c, K), 'Measure me', 'Ask a friend to help you measure. Fill in "later" when you open the capsule.')}
        <div class="grow">${table(['', 'Now', 'Later', 'Difference'], ['My height', 'My arm span', 'My foot length', 'My hand span', 'Shoe size', 'How far I can jump', 'How long I can hold my breath', 'Number of teeth I have lost'].map((x) => [`<b>${x}</b>`, '', '', '']), ['60mm'], 21)}
        <div class="row" style="margin-top:5mm"><div class="cd soft center" style="align-items:center">${sprite('shoe', T, 18)}<div>Trace your foot on the back of this page!</div></div><div class="cd">${field('Measured by')}${field('Date')}</div></div></div>`,
    },
    {
      key: 'faves',
      name: 'My favourites',
      note: '12 favourites in a grid.',
      html: (c) => `${head(clsLine(c, K), 'My favourite things', 'Write or draw. Will they still be your favourites later?')}
        <div class="grow g3" style="grid-template-rows:repeat(4,1fr)">${[['Food', 'apple'], ['Colour', 'brush'], ['Song', 'note'], ['Book', 'book'], ['Game', 'puzzle'], ['Show / movie', 'star'], ['Animal', 'cat'], ['Sport', 'ball'], ['Snack', 'cake'], ['Place', 'house'], ['Toy / item', 'gift'], ['Drink', 'cup']].map(([n, m], i) => `<div class="cd"><div style="display:flex;align-items:center;gap:2mm">${icon(m, 200 + i, 9)}<b>${n}</b></div><div class="grow"></div>${lines(1, 7)}</div>`).join('')}</div>`,
    },
    {
      key: 'family',
      name: 'My family and home',
      note: 'Who lives with me, my home.',
      html: (c) => `${head(clsLine(c, K), 'My family and home', 'Draw the people (and pets!) at home.')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">${draw('draw your family', 110)}
        <div class="g2">${card('WHO LIVES WITH ME', lines(4, 8))}${card('MY HOME', `${field('Type of home')}${field('My favourite room')}${field('Something we do together')}`)}</div>
        ${card('A FAMILY MEMORY FROM THIS YEAR', lines(3, 8))}</div>`,
    },
    {
      key: 'friends',
      name: 'My friends',
      note: 'Friends now and what we do.',
      html: (c) => `${head(clsLine(c, K), 'My friends', 'Who are your friends right now? Will they still be your friends later?')}
        <div class="grow g2" style="grid-template-rows:repeat(3,1fr)">${Array.from({ length: 6 }, () => `<div class="cd"><div style="display:flex;gap:3mm"><div class="dr" style="width:26mm;height:26mm;flex-shrink:0"><span>draw</span></div><div style="flex:1;display:grid;gap:2mm;align-content:start">${field('Name')}<div class="small"><b>We like to:</b></div>${lines(2, 7)}</div></div></div>`).join('')}</div>`,
    },
    {
      key: 'timeline',
      name: 'Highlights timeline',
      note: 'Best moments of the year so far.',
      html: (c) => `${head(clsLine(c, K), 'My year so far', 'Write a highlight for each term. Draw a tiny picture too.')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm;position:relative;padding-left:12mm">
          <div style="position:absolute;left:4mm;top:0;bottom:0;width:1.6mm;background:var(--m)"></div>
          ${['Term 1', 'Term 2', 'Term 3', 'Term 4'].map((t) => `<div class="cd shadow" style="flex:1;position:relative"><span style="position:absolute;left:-11.5mm;top:3mm;width:7mm;height:7mm;background:var(--ac);border:0.8mm solid var(--dk)"></span><b class="big">${t}</b><div class="row grow"><div>${lines(3, 8)}</div><div style="flex:0 0 40mm">${draw('picture', 30)}</div></div></div>`).join('')}
        </div>`,
    },
    {
      key: 'goals',
      name: 'My goals',
      note: 'Goals for school, me, and helping others.',
      html: (c) => `${head(clsLine(c, K), 'My goals', 'What do you want to achieve by the time you open this capsule?', sprite('trophy', T, 18))}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">
        ${[['A SCHOOL GOAL', 'pencil'], ['A HEALTH OR SPORT GOAL', 'ball'], ['A KINDNESS GOAL', 'heart'], ['A NEW SKILL I WANT TO LEARN', 'bulb']].map(([t, m], i) => `<div class="cd" style="flex:1"><div style="display:flex;align-items:center;gap:3mm">${icon(m, 220 + i, 9)}<span class="px cd-h">${t}</span></div>${lines(2, 8)}<div class="small"><b>When I open it:</b> ☐ achieved &nbsp; ☐ nearly there &nbsp; ☐ still working on it</div></div>`).join('')}
        </div>`,
    },
    {
      key: 'predict',
      name: 'Predictions',
      note: 'Guess the future, check later.',
      html: (c) => `${head(clsLine(c, K), 'My predictions', 'Guess what will be true when the capsule is opened. Tick if you were right!')}
        <div class="grow">${table(['I predict…', 'My guess', 'Right?'], ['My height will be', 'My best friend will be', 'My favourite food will be', 'My favourite song will be', 'I will have learnt to', 'Something new in our school', 'Something new in our class', 'Something new in Singapore', 'A new invention', 'My next teacher will be'].map((x) => [`<b>${x}</b>`, '', '☐']), ['62mm', '', '17mm'], 23)}</div>`,
    },
    {
      key: 'letter',
      name: 'Letter to future me',
      note: 'Lined letter page.',
      html: (c) => `${head(clsLine(c, K), 'A letter to future me', 'Tell your future self about now. Ask questions. Give advice.', sprite('letter', T, 18))}
        <div class="grow cd"><div style="font-size:13pt">Dear future me,</div>${lines(18, 9)}<div style="display:flex;justify-content:flex-end;gap:3mm;align-items:flex-end;margin-top:auto">From, ${field('')}</div></div>`,
    },
    {
      key: 'questions',
      name: 'Questions now and later',
      note: 'Answer now; answer again later.',
      html: (c) => `${head(clsLine(c, K), 'Now and later', 'Answer each question now. Answer again when you open the capsule.')}
        <div class="grow" style="display:grid;grid-template-rows:repeat(6,1fr);gap:3mm">${['What makes you happy?', 'What are you scared of?', 'What is your biggest dream?', 'Who do you look up to?', 'What is the best thing about school?', 'What would you change about the world?'].map((q) => `<div class="cd" style="padding:2.5mm 4mm"><b>${q}</b><div class="row grow"><div><span class="tag">NOW</span>${lines(2, 7)}</div><div><span class="tag" style="background:var(--dk)">LATER</span>${lines(2, 7)}</div></div></div>`).join('')}</div>`,
    },
    {
      key: 'learning',
      name: 'Good at, still learning',
      note: 'Strengths and growth areas.',
      html: (c) => `${head(clsLine(c, K), 'Good at · Still learning', 'Be honest and kind to yourself.')}
        <div class="grow g2">
          ${card('I AM GOOD AT', `<div class="center">${sprite('trophy', T, 22)}</div>${lines(9, 9)}`, 'soft')}
          ${card('I AM STILL LEARNING', `<div class="center">${sprite('plant', T, 22)}</div>${lines(9, 9)}`, 'soft')}
        </div>
        ${card('ONE THING I WILL KEEP PRACTISING', lines(2, 9))}`,
    },
    {
      key: 'hopes',
      name: 'Worries and hopes',
      note: 'Name a worry; plant a hope.',
      html: (c) => `${head(clsLine(c, K), 'Worries and hopes', 'Write a worry and a hope. Later, see how things turned out.')}
        <div class="grow g2" style="grid-template-rows:1fr auto">
          ${card('A WORRY I HAVE NOW', `${draw('cloud', 40)}${lines(5, 8)}`)}
          ${card('A HOPE I HAVE NOW', `${draw('sun', 40)}${lines(5, 8)}`)}
          ${card('LATER: WHAT HAPPENED TO MY WORRY?', lines(3, 8), 'soft')}
          ${card('LATER: DID MY HOPE COME TRUE?', lines(3, 8), 'soft')}
        </div>`,
    },
    {
      key: 'world',
      name: 'The world right now',
      note: 'Prices, news, trends.',
      html: (c) => `${head(clsLine(c, K), 'The world right now', 'Things will change! Record what life is like today.', sprite('globe', T, 18))}
        <div class="grow g2" style="align-content:start">
        ${[['A packet of chicken rice costs', 'bowl'], ['A bubble tea costs', 'cup'], ['A popular song is', 'note'], ['A popular game or app is', 'puzzle'], ['Something in the news', 'letter'], ['The weather today', 'sun'], ['A popular toy or trend', 'gift'], ['A popular word or saying', 'chat'], ['A new building or MRT line', 'bus'], ['Our Prime Minister is', 'star']].map(([l, m], i) => `<div class="cd" style="gap:1.5mm"><div style="display:flex;align-items:center;gap:2mm">${icon(m, 240 + i, 8)}<b class="small">${l}</b></div>${lines(2, 8)}</div>`).join('')}
        </div>`,
    },
    {
      key: 'advice',
      name: 'Advice for future me',
      note: 'Tips from me now to me later.',
      html: (c) => `${head(clsLine(c, K), 'Advice for future me', 'What do you know now that your future self should remember?')}
        <div class="grow" style="display:grid;grid-template-rows:repeat(5,1fr);gap:3.5mm">${['About friendship', 'About school work', 'About family', 'About being kind', 'About not giving up'].map((t, i) => `<div class="cd shadow" style="flex-direction:row;align-items:center;gap:4mm">${icon(['heart', 'pencil', 'house', 'hand', 'trophy'][i], 260 + i, 14)}<div style="flex:1"><b>${t}</b>${lines(2, 8)}</div></div>`).join('')}</div>`,
    },
    {
      key: 'class',
      name: 'Class snapshot',
      note: 'One class page: signatures and memories.',
      html: (c) => `${head(clsLine(c, K), `Our class${c.cls ? ` ${c.cls}` : ''}, this year`, 'Everyone signs and adds one word about our class.')}
        <div class="grow" style="display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(8,1fr);gap:2mm">${Array.from({ length: 40 }, (_, i) => `<div style="border:0.5mm dashed #aaa;border-radius:1.5mm;padding:1mm;font-size:8pt;color:#aaa">${i + 1}</div>`).join('')}</div>
        <div class="row">${card('OUR CLASS MOTTO', lines(1, 8))}${card('OUR BEST CLASS MOMENT', lines(1, 8))}</div>`,
    },
    {
      key: 'opening',
      name: 'Opening-day reflection',
      note: 'Fill in when the capsule is opened.',
      html: (c) => `${head(clsLine(c, 'OPENING DAY'), 'I opened my time capsule!', 'Read everything inside, then reflect.', sprite('gift', T, 18))}
        ${fields('Name', 'Opened on')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">
          ${card('WHAT SURPRISED ME THE MOST', lines(3, 8))}
          ${card('WHAT HAS CHANGED ABOUT ME', lines(3, 8))}
          ${card('WHAT HAS STAYED THE SAME', lines(3, 8))}
          ${card('A GOAL I ACHIEVED', lines(2, 8))}
          ${card('A NEW GOAL FOR NEXT YEAR', lines(2, 8))}
        </div>`,
    },
    {
      key: 'envelope',
      name: 'Capsule envelope',
      note: 'Cut, fold and glue to hold everything.',
      html: (c) => `${head(clsLine(c, K), 'Capsule envelope', 'Cut on the solid line. Fold on the dashed lines. Glue the side flaps.')}
        <div class="grow" style="display:grid;place-items:center"><div style="position:relative;width:170mm;height:200mm">
          <div style="position:absolute;left:25mm;top:0;width:120mm;height:45mm;border:0.6mm solid #1d1d1f;border-bottom:0.6mm dashed #888;border-radius:20mm 20mm 0 0;display:grid;place-items:center" class="px muted">TOP FLAP</div>
          <div style="position:absolute;left:25mm;top:45mm;width:120mm;height:85mm;border:0.6mm solid #1d1d1f;background:var(--lt);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3mm">${sprite('gift', T, 18)}<span class="px" style="font-size:12pt;color:var(--dk)">TIME CAPSULE</span><div style="width:90mm">${field('Name')}${field('Open on')}</div></div>
          <div style="position:absolute;left:0;top:50mm;width:25mm;height:75mm;border:0.6mm solid #1d1d1f;border-right:0.6mm dashed #888;border-radius:6mm 0 0 6mm;display:grid;place-items:center;font-size:8pt;color:#888">glue</div>
          <div style="position:absolute;right:0;top:50mm;width:25mm;height:75mm;border:0.6mm solid #1d1d1f;border-left:0.6mm dashed #888;border-radius:0 6mm 6mm 0;display:grid;place-items:center;font-size:8pt;color:#888">glue</div>
          <div style="position:absolute;left:25mm;top:130mm;width:120mm;height:70mm;border:0.6mm solid #1d1d1f;border-top:0.6mm dashed #888;display:grid;place-items:center" class="muted">back (fold up)</div>
        </div></div>
        <div class="foot">✂ Tip: print on coloured paper or card for a sturdier envelope.</div>`,
    },
  ],
}

