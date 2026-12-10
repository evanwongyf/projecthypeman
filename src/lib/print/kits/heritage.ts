/** Heritage Show-and-Tell Kit: pupils research and share their family's heritage, then learn from each other's. */
import { bullets, card, checks, clsLine, cuts, draw, esc, field, fields, head, icon, lines, sprite, steps, table, type Kit } from '../kit'

const T = { main: '#c8102e', dark: '#5c0613', light: '#fdeceb', accent: '#f2b632' }
const K = 'HERITAGE SHOW-AND-TELL'

export const HERITAGE: Kit = {
  key: 'heritage',
  name: 'Heritage Show-and-Tell',
  blurb: 'Research sheets (family story, tree, elder interview, recipe, festival, special object), presentation cue cards, a peer-feedback slip, a rubric, a heritage passport and a fair planner.',
  theme: T,
  motif: 'globe',
  templates: [
    {
      key: 'plan',
      name: 'Planning sheet',
      note: 'Choose a topic and prepare.',
      html: (c) => `${head(clsLine(c, K), 'My show-and-tell plan', 'Choose what you will share about your heritage.', sprite('globe', T, 18))}
        ${fields('Name', 'My show-and-tell date')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">
        ${card('I WILL SHARE ABOUT (TICK ONE)', `<div class="g3">${['A special object', 'A family recipe', 'A festival', 'Traditional clothing', 'A traditional game', 'A family story', 'A song or dance', 'Our language', 'Something else'].map((x) => `<span>☐ ${x}</span>`).join('')}</div>`, 'soft')}
        ${card('WHAT I WILL BRING OR SHOW', lines(2, 9))}
        ${card('WHO CAN HELP ME FIND OUT MORE', lines(2, 9))}
        ${card('MY TO-DO LIST', checks(['Talk to my family about it', 'Fill in my research sheet', 'Get my object, photo or drawing ready', 'Write my cue cards', 'Practise speaking for 2 minutes']))}
        </div>`,
    },
    {
      key: 'story',
      name: 'My family story',
      note: 'Where my family comes from.',
      html: (c) => `${head(clsLine(c, K), 'My family\'s story', 'Ask your family. Write and draw what you learn.')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">
        <div class="g2">${field('My family\'s roots are in')}${field('Languages we speak')}</div>
        ${card('HOW MY FAMILY CAME TO BE HERE', lines(5, 9))}
        <div class="row">${card('A PICTURE OF MY FAMILY', draw('draw or stick a photo', 70))}${card('SOMETHING SPECIAL WE DO TOGETHER', lines(7, 9))}</div>
        ${card('ONE THING I AM PROUD OF ABOUT MY FAMILY', lines(2, 9))}
        </div>`,
    },
    {
      key: 'tree',
      name: 'Family tree',
      note: 'Three generations.',
      html: (c) => {
        const box = (l: string) => `<div class="cd soft center" style="padding:2mm;gap:1mm;align-items:center"><div class="dr" style="width:20mm;height:18mm"><span></span></div><div class="small"><b>${l}</b></div><div style="width:100%;border-bottom:0.4mm solid #333;height:6mm"></div></div>`
        return `${head(clsLine(c, K), 'My family tree', 'Draw faces, write names. Add where each person was born if you can.', sprite('tree', T, 18))}
        <div class="grow fill" style="display:flex;flex-direction:column;justify-content:space-around;gap:4mm">
          <div class="g4">${['Grandfather', 'Grandmother', 'Grandfather', 'Grandmother'].map(box).join('')}</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:30mm;padding:0 18mm">${['Father', 'Mother'].map(box).join('')}</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8mm;padding:0 10mm">${['Me', 'Sibling', 'Sibling'].map(box).join('')}</div>
        </div>
        <div class="foot">Families come in all shapes. Change the labels to fit yours.</div>`
      },
    },
    {
      key: 'interview',
      name: 'Interview an elder',
      note: 'Questions for a grandparent or older relative.',
      html: (c) => `${head(clsLine(c, K), 'Interview an elder', 'Ask a grandparent or older relative. Listen carefully and write their answers.', sprite('chat', T, 18))}
        ${fields('I interviewed', 'They are my', 'Date')}
        <div class="grow" style="display:grid;grid-template-rows:repeat(7,1fr);gap:2.5mm">${['Where did you grow up? What was it like?', 'What games did you play as a child?', 'What was school like for you?', 'What food did you eat on special days?', 'Which festivals did your family celebrate? How?', 'What is something that has changed a lot since then?', 'What advice would you give me?'].map((q, i) => `<div class="cd" style="padding:2mm 4mm;gap:1mm"><b class="small">${i + 1}. ${q}</b>${lines(2, 7)}</div>`).join('')}</div>`,
    },
    {
      key: 'recipe',
      name: 'Family recipe card',
      note: 'A dish from my heritage.',
      html: (c) => `${head(clsLine(c, K), 'Our family recipe', 'A dish that is special to my family.', sprite('bowl', T, 18))}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">
        <div class="g2">${field('Name of the dish')}${field('We eat it when')}</div>
        <div class="row" style="flex:1"><div style="flex:0 0 72mm;display:flex;flex-direction:column;gap:4mm">${card('INGREDIENTS', lines(8, 8))}${card('PICTURE', draw('draw the dish', 50))}</div>
        ${card('HOW TO MAKE IT', `${Array.from({ length: 8 }, (_, i) => `<div style="display:flex;gap:2mm;align-items:flex-end"><span class="tag">${i + 1}</span><div style="flex:1">${lines(2, 7)}</div></div>`).join('')}`)}</div>
        ${field('Recipe from')}
        </div>`,
    },
    {
      key: 'festival',
      name: 'A festival I celebrate',
      note: 'Customs, food, clothes and meaning.',
      html: (c) => `${head(clsLine(c, K), 'A festival I celebrate', 'Tell us about a festival your family celebrates.', sprite('ribbon', T, 18))}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">
        <div class="g2">${field('Festival')}${field('When it is')}</div>
        <div class="g2 grow">
          ${card('WHAT IT CELEBRATES OR MEANS', lines(5, 8))}
          ${card('WHAT WE DO', lines(5, 8))}
          ${card('SPECIAL FOOD', lines(4, 8))}
          ${card('WHAT WE WEAR', lines(4, 8))}
          ${card('A GREETING WE SAY', `${lines(1, 8)}<div class="small">It means:</div>${lines(1, 8)}`)}
          ${card('MY FAVOURITE PART', lines(3, 8))}
        </div></div>`,
    },
    {
      key: 'object',
      name: 'Special object card',
      note: 'Tell the story of a heritage item.',
      html: (c) => `${head(clsLine(c, K), 'My special object', 'An item that tells a story about my family.')}
        <div class="grow row"><div style="flex:0 0 85mm;display:flex;flex-direction:column;gap:4mm">${draw('draw your object', 100)}${field('It is called')}${field('It belongs to')}${field('It is about ___ years old')}</div>
        <div style="display:flex;flex-direction:column;gap:4mm">${card('WHAT IT IS USED FOR', lines(4, 8))}${card('WHERE IT CAME FROM', lines(4, 8))}${card('WHY IT IS SPECIAL TO US', lines(5, 8))}</div></div>
        ${card('HANDLE WITH CARE!', '<div class="small">Bring fragile or precious objects only with a parent\'s permission. A photo or drawing works too.</div>', 'soft')}`,
    },
    {
      key: 'languages',
      name: 'Languages in my family',
      note: 'Words and phrases from home.',
      html: (c) => `${head(clsLine(c, K), 'Languages in my family', 'Teach the class some words from home.', sprite('chat', T, 18))}
        ${field('Languages and dialects spoken at home')}
        <div class="grow">${table(['English', 'In my family\'s language', 'How to say it'], ['Hello', 'Thank you', 'Good morning', 'Grandmother', 'Grandfather', 'Let\'s eat!', 'I love you', 'Happy festival!', 'Goodbye', 'Friend'].map((w) => [`<b>${w}</b>`, '', '']), ['45mm', '', '55mm'], 16)}</div>
        ${field('I learnt these words from')}`,
    },
    {
      key: 'games',
      name: 'Traditional games',
      note: 'A game from the past.',
      html: (c) => `${head(clsLine(c, K), 'A traditional game', 'Ask an elder about a game they played. Teach it to the class!', sprite('ball', T, 18))}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">
        <div class="g2">${field('Name of the game')}${field('Number of players')}</div>
        <div class="row">${card('WHAT YOU NEED', lines(4, 8))}${card('DRAW IT', draw('picture', 34))}</div>
        ${card('HOW TO PLAY', steps(Array.from({ length: 5 }, () => lines(1, 8))))}
        ${card('HOW TO WIN', lines(2, 8))}
        <div class="muted">Ideas: five stones, chapteh, zero point, kuti-kuti, pick-up sticks, hopscotch, congkak, spinning tops</div>
        </div>`,
    },
    {
      key: 'journey',
      name: 'Family journey map',
      note: 'Where my family has lived.',
      html: (c) => `${head(clsLine(c, K), 'My family\'s journey', 'Where did your family live before? Draw the path to where you live now.', sprite('globe', T, 18))}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">
        ${draw('draw a simple map and mark each place with a dot', 120)}
        ${table(['Place', 'Who lived there', 'When', 'Why they moved'], 6, ['40mm', '45mm', '25mm', ''], 12)}
        </div>`,
    },
    {
      key: 'thennow',
      name: 'Then and now',
      note: 'Compare life long ago with today.',
      html: (c) => `${head(clsLine(c, K), 'Then and now', 'Ask an elder how life was different when they were your age.')}
        <div class="grow">${table(['', 'THEN (when they were young)', 'NOW (my life)'], ['School', 'Toys and games', 'Food', 'Home', 'Getting around', 'Shopping', 'Phones and TV', 'Clothes'].map((x) => [`<b>${x}</b>`, '', '']), ['34mm'], 25)}</div>`,
    },
    {
      key: 'qcards',
      name: 'Audience question cards (12)',
      note: 'Good questions to ask presenters.',
      html: (c) => `${head(clsLine(c, K), 'Questions to ask', 'Cut out. Hand them to the audience to ask after each show-and-tell.')}
        ${cuts(3, 4, ['Why is it special to your family?', 'Who taught you about this?', 'How old is it?', 'When do you use or eat it?', 'What does it mean?', 'How does it make you feel?', 'Is it the same in other families?', 'What is your favourite part?', 'How is it made?', 'Would you pass it on one day?', 'What else would you like to learn about it?', 'Is there a story behind it?'].map((q, i) => `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2mm;height:100%;text-align:center">${icon('chat', 500 + i, 10)}<b style="font-size:12.5pt">${q}</b></div>`))}`,
    },
    {
      key: 'cue',
      name: 'Presentation cue cards (4)',
      note: 'Beginning, middle, end and Q&A.',
      html: (c) => `${head(clsLine(c, K), 'My cue cards', 'Write key words only. Hold them while you speak.')}
        ${cuts(2, 2, [['1 · HELLO', 'Good morning! My name is… Today I will share about…'], ['2 · WHAT IT IS', 'This is… It is used for… / It comes from…'], ['3 · WHY IT MATTERS', 'It is special to my family because…'], ['4 · THE END', 'Thank you for listening. Any questions?']].map(([t, h]) => `<span class="px" style="font-size:9pt;color:var(--dk)">${t}</span><div class="muted">${h}</div>${lines(6, 8)}`))}`,
    },
    {
      key: 'feedback',
      name: 'Peer feedback slips (6)',
      note: 'Two stars and a wish.',
      html: (c) => `${head(clsLine(c, K), 'Two stars and a wish', 'Give kind, specific feedback to the presenter.')}
        ${cuts(2, 3, Array.from({ length: 6 }, () => `${field('To')}<div class="small">★ I liked…</div>${lines(1, 7)}<div class="small">★ I learnt…</div>${lines(1, 7)}<div class="small">✦ I wish you had told us more about…</div>${lines(1, 7)}${field('From')}`))}`,
    },
    {
      key: 'rubric',
      name: 'Presentation checklist',
      note: 'Self- and teacher-check.',
      html: (c) => `${head(clsLine(c, K), 'Show-and-tell checklist', 'Tick before you present. Your teacher ticks after.')}
        ${fields('Name', 'Topic')}
        <div class="grow">${table(['I…', 'Me', 'Teacher'], ['Spoke clearly and loudly enough', 'Looked at my audience', 'Showed my object, photo or drawing', 'Explained what it is', 'Explained why it is special to my family', 'Shared something I learnt from my family', 'Kept to about 2 minutes', 'Answered questions politely', 'Listened well to others'].map((x) => [x, '☆ ☆ ☆', '☆ ☆ ☆']), ['', '32mm', '32mm'], 17)}</div>
        ${card('TEACHER\'S COMMENT', lines(2, 8))}`,
    },
    {
      key: 'passport',
      name: 'Heritage passport',
      note: 'Collect a stamp for every presenter.',
      html: (c) => `${head(clsLine(c, K), 'My heritage passport', 'After each show-and-tell, write what you learnt and get a stamp or signature.', sprite('key', T, 18))}
        ${fields('Passport holder', 'Class')}
        <div class="grow g3" style="grid-template-rows:repeat(4,1fr)">${Array.from({ length: 12 }, (_, i) => `<div class="cd" style="padding:2.5mm 3mm;gap:1mm"><div style="display:flex;justify-content:space-between"><span class="tag">${i + 1}</span><span style="width:14mm;height:14mm;border:0.5mm dashed #aaa;border-radius:50%"></span></div>${field('Presenter')}<div class="small">I learnt:</div>${lines(2, 6)}</div>`).join('')}</div>`,
    },
    {
      key: 'learnt',
      name: 'What I learnt from my classmates',
      note: 'Reflection after the sessions.',
      html: (c) => `${head(clsLine(c, K), 'What I learnt from my classmates', 'Our class has many heritages. What did you discover?')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">
        ${card('THREE NEW THINGS I LEARNT', `<div>1.</div>${lines(1)}<div>2.</div>${lines(1)}<div>3.</div>${lines(1)}`)}
        <div class="g2">${card('SOMETHING THAT IS DIFFERENT FROM MY FAMILY', lines(4, 8))}${card('SOMETHING THAT IS THE SAME', lines(4, 8))}</div>
        ${card('A FOOD, GAME OR FESTIVAL I WANT TO TRY', lines(2, 8))}
        ${card('WHY IT MATTERS TO RESPECT EACH OTHER\'S HERITAGE', lines(3, 8), 'soft')}
        </div>`,
    },
    {
      key: 'labels',
      name: 'Museum display labels (6)',
      note: 'For a class heritage exhibition.',
      html: (c) => `${head(clsLine(c, K), 'Museum labels', 'Cut out and place beside each object at the class heritage museum.')}
        ${cuts(2, 3, Array.from({ length: 6 }, (_, i) => `<div style="display:flex;justify-content:space-between;align-items:center"><span class="px" style="font-size:8pt;color:var(--dk)">EXHIBIT No. ${i + 1}</span>${icon('star', 520 + i, 7)}</div>${field('Object')}${field('From')}${field('Lent by')}<div class="small"><b>Its story:</b></div>${lines(2, 7)}`))}`,
    },
    {
      key: 'invite',
      name: 'Letter to parents',
      note: 'Explains the activity and asks for help.',
      html: (c) => `${head(clsLine(c, 'NOTE TO PARENTS'), 'Heritage Show-and-Tell')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:3.5mm;font-size:12.5pt;line-height:1.5">
        <p>Dear Parents and Guardians,</p>
        <p>Our class${c.cls ? ` (${esc(c.cls)})` : ''} is holding a <b>Heritage Show-and-Tell</b>. Each pupil will share, for about two minutes, something that reflects their family's culture or history: an object, a recipe, a festival, a game, a language or a family story.</p>
        <p>This helps pupils appreciate their own roots and learn to respect the many cultures in our class and in Singapore.</p>
        <p><b>How you can help:</b></p>
        ${bullets(['Talk with your child about your family\'s background and traditions', 'Help them pick one item or topic to share', 'Let them interview a grandparent or older relative if possible', 'Send precious items only if you are comfortable; a photo works well too'])}
        <div class="g2">${field('Show-and-tell date')}${field('Please return the plan by')}</div>
        <p>You are warmly welcome to join us. Thank you for your support!</p>
        <div class="g2" style="margin-top:auto">${field('Teacher')}${field('Date')}</div>
        </div>`,
    },
    {
      key: 'fair',
      name: 'Heritage fair planner',
      note: 'Plan a class or level heritage fair.',
      html: (c) => `${head(clsLine(c, 'TEACHER PLANNER'), 'Class heritage fair', 'Turn the show-and-tells into a mini fair for another class or parents.')}
        <div class="g3">${field('Date')}${field('Venue')}${field('Guests')}</div>
        <div class="grow">${table(['Station', 'Theme', 'Pupils in charge', 'Things needed'], [['1', 'Food tasting (check allergies)', '', ''], ['2', 'Traditional games', '', ''], ['3', 'Clothing and costumes', '', ''], ['4', 'Languages corner', '', ''], ['5', 'Heritage museum', '', ''], ['6', 'Music and dance', '', ''], ['7', 'Festivals', '', ''], ['8', '', '', '']], ['16mm', '50mm', '', ''], 15)}</div>
        ${card('BEFORE THE DAY', `<div class="g2">${checks(['Inform parents and guests', 'Check food allergies', 'Book the venue'])}${checks(['Print museum labels', 'Prepare passports for guests', 'Plan clean-up teams'])}</div>`, 'soft')}`,
    },
  ],
}
