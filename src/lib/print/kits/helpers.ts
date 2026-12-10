/** Community Helper Letters Kit: pupils write thank-you letters and cards to the people who keep our community running. */
import { bullets, card, checks, clsLine, cuts, draw, esc, field, fields, head, icon, lines, poster, sprite, steps, table, type Kit } from '../kit'

const T = { main: '#2a9d4b', dark: '#0f4a22', light: '#e6f6ea', accent: '#ffb703' }
const K = 'COMMUNITY HELPER LETTERS'

const HELPERS: [string, string, string][] = [
  ['Doctors and nurses', 'plus', 'take care of us when we are sick'],
  ['Bus captains and MRT staff', 'bus', 'get us where we need to go safely'],
  ['Hawkers', 'bowl', 'cook delicious food for us every day'],
  ['Cleaners', 'broom', 'keep our estates and schools clean'],
  ['Police officers', 'key', 'keep our neighbourhoods safe'],
  ['SCDF firefighters and paramedics', 'drop', 'rescue people in emergencies'],
  ['Postal workers and delivery riders', 'letter', 'bring letters and parcels to our door'],
  ['Security officers', 'door', 'look after our buildings'],
  ['Teachers and school staff', 'book', 'help us learn and grow'],
  ['Librarians', 'book', 'help us find great books'],
  ['Gardeners and NParks staff', 'tree', 'look after our parks and trees'],
  ['Town council workers', 'house', 'fix and look after our estates'],
]

/** A letter page addressed to one kind of helper, with prompts that fit their job. */
const helperLetter = (who: string, m: string, prompts: string[]) => (c: { cls: string }) =>
  `${head(clsLine(c, K), `Dear ${who}`, 'Use the prompts to help you. Write in full sentences.', sprite(m, T, 18))}
  <div class="grow fill" style="display:flex;flex-direction:column;gap:3mm">
  <div class="cd soft small fix" style="padding:2.5mm 4mm"><b>Ideas:</b> ${prompts.map(esc).join(' · ')}</div>
  <div class="cd grow"><div style="display:flex;justify-content:flex-end"><div style="width:60mm">${field('Date')}</div></div><div style="font-size:13pt">Dear ${esc(who)},</div>${lines(15, 9)}<div style="align-self:flex-end;width:70mm;display:grid;gap:3mm">${field('From')}${field('Class')}</div></div>
  </div>`

export const HELPERS_KIT: Kit = {
  key: 'helpers',
  name: 'Community Helper Letters',
  blurb: 'Teacher guide, brainstorm and planning sheets, letter pages for lower and upper primary, helper-specific letters, cards, postcards, an envelope, a word bank and a delivery log.',
  theme: T,
  motif: 'letter',
  templates: [
    {
      key: 'guide',
      name: 'Teacher guide',
      note: 'How to run the project in 4 lessons.',
      html: (c) => `${head(clsLine(c, 'TEACHER GUIDE'), 'Community Helper Letters', 'Pupils thank the people who serve our community, in their own words.')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">
        ${steps(['<b>Lesson 1 · Who helps us?</b> Use the helpers poster. Pupils brainstorm helpers they see every day and what life would be like without them.', '<b>Lesson 2 · Plan.</b> Pupils pick a helper and complete the letter planner. Teach the parts of a letter with the checklist.', '<b>Lesson 3 · Write.</b> Lower primary use the letter with frames; upper primary use the lined letter or a helper-specific letter. Peer-check with the checklist.', '<b>Lesson 4 · Deliver.</b> Make cards or postcards, fold envelopes and deliver by hand where possible. Fill in the delivery log and reflect.'])}
        <div class="g2">${card('DELIVERY IDEAS', bullets(['Hand letters to school cleaners, canteen and security staff in person', 'Post to a nearby polyclinic, fire station or neighbourhood police post', 'Give to the bus interchange or MRT station control room', 'Invite a helper to class and present the letters']), 'soft')}${card('GOOD TO KNOW', bullets(['Check with the organisation before visiting', 'Pupils should not share home addresses', 'Use first names and class only', 'Photos need consent from helpers and parents']), 'soft')}</div>
        </div>`,
    },
    {
      key: 'poster',
      name: 'Our community helpers poster',
      note: '12 helpers with what they do.',
      html: (c) => `${head(clsLine(c, K), 'Who helps our community?', 'Every day, many people work to keep us safe, healthy and happy.')}
        <div class="grow g3" style="grid-template-rows:repeat(4,1fr)">${HELPERS.map(([n, m, d], i) => `<div class="cd shadow" style="align-items:center;justify-content:center;text-align:center;gap:1.5mm">${icon(m, 600 + i, 16)}<b>${n}</b><span class="muted" style="font-size:9.5pt">${d}</span></div>`).join('')}</div>`,
    },
    {
      key: 'brainstorm',
      name: 'Brainstorm web',
      note: 'Who helps me, and how?',
      html: (c) => `${head(clsLine(c, K), 'Helpers in my life', 'Write a helper in each bubble and how they help you.')}
        <div class="grow" style="position:relative">
          <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:62mm;height:42mm;border:1.2mm solid var(--dk);border-radius:50%;background:var(--lt);display:grid;place-items:center;text-align:center"><span class="px" style="font-size:11pt">PEOPLE<br>WHO HELP ME</span></div>
          ${[[2, 2], [36, 0], [70, 2], [0, 40], [72, 40], [2, 78], [36, 80], [70, 78]].map(([x, y]) => `<div style="position:absolute;left:${x}%;top:${y}%;width:28%;height:20%;border:0.8mm solid #1d1d1f;border-radius:7mm;padding:3mm 4mm;display:flex;flex-direction:column;gap:1mm">${field('Who')}<div class="small">How:</div>${lines(2, 6)}</div>`).join('')}
        </div>`,
    },
    {
      key: 'planner',
      name: 'Letter planner',
      note: 'Plan before writing.',
      html: (c) => `${head(clsLine(c, K), 'Plan my letter', 'Plan your ideas before you write.', sprite('pencil', T, 18))}
        ${fields('Name', 'Class')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">
        ${card('I AM WRITING TO', `${field('Helper')}${field('Where they work')}`)}
        ${card('WHAT THEY DO FOR US', lines(3, 8))}
        ${card('A TIME THEY HELPED ME OR MY FAMILY', lines(3, 8))}
        ${card('HOW THEIR WORK MAKES OUR LIVES BETTER', lines(3, 8))}
        ${card('A QUESTION I WANT TO ASK THEM', lines(1, 8))}
        ${card('HOW I WILL END MY LETTER', `${lines(1, 8)}<div class="muted small">e.g. Thank you for all your hard work. / We appreciate you!</div>`)}
        </div>`,
    },
    {
      key: 'lower',
      name: 'Letter with frames (P1–P3)',
      note: 'Sentence frames and a picture box.',
      html: (c) => `${head(clsLine(c, K), 'A thank-you letter', 'Fill in the blanks. Draw a picture of your helper.', sprite('heart', T, 18))}
        <div class="grow cd" style="gap:5mm;font-size:15pt;line-height:1.3">
          <div>Dear <span style="display:inline-block;width:110mm;border-bottom:0.5mm solid #333"></span>,</div>
          <div>Thank you for <span style="display:inline-block;width:135mm;border-bottom:0.5mm solid #333"></span></div>
          <div style="border-bottom:0.5mm solid #333;height:9mm"></div>
          <div>You help us by <span style="display:inline-block;width:128mm;border-bottom:0.5mm solid #333"></span></div>
          <div style="border-bottom:0.5mm solid #333;height:9mm"></div>
          <div>I like it when you <span style="display:inline-block;width:122mm;border-bottom:0.5mm solid #333"></span></div>
          ${draw('draw your helper at work', 85)}
          <div>From, <span style="display:inline-block;width:80mm;border-bottom:0.5mm solid #333"></span></div>
        </div>`,
    },
    {
      key: 'upper',
      name: 'Lined letter (P4–P6)',
      note: 'Full letter with layout guide.',
      html: (c) => `${head(clsLine(c, K), 'A letter of thanks', 'Remember: date, greeting, three paragraphs, closing and your name.')}
        <div class="grow cd">
          <div style="display:flex;justify-content:flex-end"><div style="width:60mm">${field('Date')}</div></div>
          <div style="width:110mm">${field('Dear')}</div>
          <div class="muted small" style="margin-top:2mm">¶1 Who you are and why you are writing</div>${lines(4, 8.5)}
          <div class="muted small">¶2 What they do and a time it helped you</div>${lines(6, 8.5)}
          <div class="muted small">¶3 Your thanks and good wishes</div>${lines(4, 8.5)}
          <div style="align-self:flex-end;width:75mm;display:grid;gap:3mm;margin-top:auto">${field('Yours sincerely,')}${field('Name')}${field('Class')}</div>
        </div>`,
    },
    {
      key: 'card',
      name: 'Fold-up thank-you card',
      note: 'Fold in half: front cover and inside message.',
      html: (c) => `<div class="grow" style="display:flex;flex-direction:column">
        <div style="flex:1;transform:rotate(180deg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5mm;background:var(--lt);border:1.2mm solid var(--dk)">
          <div style="display:flex;gap:5mm">${sprite('heart', T, 20)}${sprite('star', T, 20)}${sprite('heart', T, 20)}</div>
          ${poster('THANK YOU!', 40)}
          <div class="px muted" style="font-size:9pt">${esc(clsLine(c, 'FROM OUR CLASS'))}</div>
        </div>
        <div style="height:0;border-top:0.6mm dashed #888;position:relative"><span style="position:absolute;right:0;top:-5mm;font-size:8pt;color:#888">fold here</span></div>
        <div style="flex:1;display:flex;flex-direction:column;gap:3mm;padding:8mm 10mm;border:1.2mm solid var(--dk);border-top:0">
          ${field('Dear')}${lines(9, 8.5)}<div style="align-self:flex-end;width:70mm">${field('From')}</div>
        </div>
      </div>`,
    },
    {
      key: 'postcards',
      name: 'Postcards (4)',
      note: 'Quick notes; draw on the back.',
      html: (c) => `${head(clsLine(c, K), 'Thank-you postcards', 'Cut out. Write on the lines; draw a picture on the back.')}
        ${cuts(2, 2, Array.from({ length: 4 }, (_, i) => `<div style="display:flex;justify-content:space-between;align-items:flex-start"><span class="px" style="font-size:9pt;color:var(--dk)">GREETINGS!</span><span style="width:16mm;height:19mm;border:0.6mm dashed #888;display:grid;place-items:center">${icon(['heart', 'star', 'sun', 'flower'][i], 640 + i, 11)}</span></div><div class="row grow"><div>${lines(5, 8)}</div><div style="border-left:0.4mm solid #aaa;padding-left:3mm;display:flex;flex-direction:column;justify-content:center;gap:3mm">${field('To')}${lines(2, 8)}</div></div>${field('From')}`))}`,
    },
    {
      key: 'envelope',
      name: 'Envelope',
      note: 'Cut, fold and glue.',
      html: (c) => `${head(clsLine(c, K), 'Make an envelope', 'Cut on the solid lines. Fold on the dashed lines. Glue the side flaps and seal.')}
        <div class="grow" style="display:grid;place-items:center"><div style="position:relative;width:180mm;height:200mm">
          <div style="position:absolute;left:25mm;top:0;width:130mm;height:50mm;border:0.6mm solid #1d1d1f;border-bottom:0.6mm dashed #888;clip-path:polygon(0 100%,50% 0,100% 100%);background:var(--lt)"></div>
          <div style="position:absolute;left:25mm;top:50mm;width:130mm;height:85mm;border:0.6mm solid #1d1d1f;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4mm"><span style="position:absolute;right:4mm;top:4mm;width:16mm;height:19mm;border:0.6mm dashed #888;display:grid;place-items:center;font-size:7pt;color:#888">stamp</span><div style="width:95mm;display:grid;gap:4mm">${field('To')}${field('')}${field('')}</div></div>
          <div style="position:absolute;left:0;top:55mm;width:25mm;height:75mm;border:0.6mm solid #1d1d1f;border-right:0.6mm dashed #888;border-radius:6mm 0 0 6mm;display:grid;place-items:center;font-size:8pt;color:#888">glue</div>
          <div style="position:absolute;right:0;top:55mm;width:25mm;height:75mm;border:0.6mm solid #1d1d1f;border-left:0.6mm dashed #888;border-radius:0 6mm 6mm 0;display:grid;place-items:center;font-size:8pt;color:#888">glue</div>
          <div style="position:absolute;left:25mm;top:135mm;width:130mm;height:65mm;border:0.6mm solid #1d1d1f;border-top:0.6mm dashed #888;display:grid;place-items:center" class="muted">back (fold up)</div>
        </div></div>`,
    },
    {
      key: 'health',
      name: 'Letter to healthcare workers',
      note: 'Doctors, nurses, clinic staff.',
      html: helperLetter('Healthcare Heroes', 'plus', ['A time you visited a clinic or hospital', 'How they cared for you or your family', 'Their long hours and hard work', 'How you keep healthy to help them']),
    },
    {
      key: 'transport',
      name: 'Letter to transport workers',
      note: 'Bus captains, MRT staff, taxi drivers.',
      html: helperLetter('Bus Captain / MRT Staff', 'bus', ['Where you travel by bus or MRT', 'How they keep passengers safe', 'Starting work very early in the morning', 'How you show good manners on public transport']),
    },
    {
      key: 'hawker',
      name: 'Letter to a hawker',
      note: 'Your favourite stall uncle or auntie.',
      html: helperLetter('Hawker Uncle / Auntie', 'bowl', ['Your favourite dish from their stall', 'Waking up early to prepare food', 'Cooking in a hot kitchen', 'Why hawker culture is special in Singapore']),
    },
    {
      key: 'cleaner',
      name: 'Letter to a cleaner',
      note: 'School, estate or hawker centre cleaners.',
      html: helperLetter('Cleaner', 'broom', ['Where you see them working', 'How a clean place makes you feel', 'Working in all kinds of weather', 'How you will help keep places clean (return trays, bin litter)']),
    },
    {
      key: 'safety',
      name: 'Letter to SCDF / police',
      note: 'For those who keep us safe.',
      html: helperLetter('Officer', 'key', ['How they keep our neighbourhood safe', 'Being brave in emergencies', 'Working day and night, even on holidays', 'What you do to stay safe']),
    },
    {
      key: 'checklist',
      name: 'Writing checklist',
      note: 'Self- and peer-check.',
      html: (c) => `${head(clsLine(c, K), 'Letter checklist', 'Check your letter, then ask a friend to check it too.')}
        <div class="grow">${table(['My letter has…', 'Me', 'Friend'], ['The date', 'A greeting (Dear …,)', 'Who I am and why I am writing', 'What the helper does', 'A specific example or memory', 'A clear "thank you"', 'Good wishes for them', 'A closing (Yours sincerely, / From,)', 'My name and class', 'Capital letters and full stops', 'Neat handwriting', 'Kind, respectful words'].map((x) => [x, '☐', '☐']), ['', '22mm', '22mm'], 14)}</div>
        ${card('MY FRIEND SAYS', lines(2, 8))}`,
    },
    {
      key: 'words',
      name: 'Word bank',
      note: 'Useful words and phrases.',
      html: (c) => `${head(clsLine(c, K), 'Word bank', 'Use these to make your letter sound warm and polite.', sprite('book', T, 18))}
        <div class="grow g2" style="grid-template-rows:auto auto auto">
          ${card('DESCRIBING THEM', `<div style="font-size:13pt;line-height:1.7">hardworking · dedicated · patient · caring · brave · cheerful · reliable · friendly · helpful · selfless · tireless</div>`, 'soft')}
          ${card('WHAT THEY DO', `<div style="font-size:13pt;line-height:1.7">protect · serve · care for · look after · keep clean · keep safe · prepare · deliver · rescue · repair</div>`, 'soft')}
          ${card('SAYING THANK YOU', bullets(['Thank you so much for…', 'I really appreciate…', 'We are grateful for…', 'Your hard work means a lot to us.']))}
          ${card('GOOD WISHES', bullets(['I hope you have a wonderful day.', 'Please take care of yourself.', 'Keep up the great work!', 'You make our community a better place.']))}
          ${card('OPENING LINES', bullets(['My name is … and I am in …', 'I am writing to thank you for…', 'I see you every day at…']))}
          ${card('CLOSINGS', bullets(['Yours sincerely,', 'With thanks,', 'Your grateful friend,', 'Warm regards,']))}
        </div>`,
    },
    {
      key: 'log',
      name: 'Delivery log',
      note: 'Track letters sent and replies.',
      html: (c) => `${head(clsLine(c, K), 'Delivery log', 'Record every letter and card the class sends.', sprite('bag', T, 18))}
        <div class="grow">${table(['Date', 'To (helper)', 'Where', 'Written by', 'Delivered by', 'Reply?'], 16, ['20mm', '38mm', '35mm', '', '28mm', '16mm'], 12)}</div>`,
    },
    {
      key: 'reply',
      name: 'Reply page for helpers',
      note: 'Send along so helpers can write back.',
      html: (c) => `${head(clsLine(c, 'A REPLY FOR OUR CLASS'), 'Dear pupils…', 'For our community helper: we would love to hear from you! Please write back if you can.', sprite('letter', T, 18))}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">
        <div class="g2">${field('My name')}${field('My job')}</div>
        ${card('WHAT I ENJOY ABOUT MY JOB', lines(3, 9))}
        ${card('A DAY IN MY WORK LIFE', lines(4, 9))}
        ${card('A MESSAGE FOR THE CLASS', lines(4, 9))}
        <div class="row">${card('A DRAWING OR STAMP', draw('', 30))}<div class="cd soft" style="justify-content:center">Please return this page to ${c.cls ? `class <b>${esc(c.cls)}</b>` : 'the class'} at our school. Thank you for all you do!</div></div>
        </div>`,
    },
    {
      key: 'banner',
      name: 'Class thank-you banner',
      note: 'Everyone signs; give it to a helper team.',
      html: (c) => `<div class="grow fill" style="display:flex;flex-direction:column;gap:5mm;border:2mm solid var(--dk);background:var(--lt);padding:10mm;box-shadow:2mm 2mm 0 var(--dk)">
        <div class="center">${poster('THANK YOU', 40)}<div class="px" style="font-size:12pt;margin-top:3mm">FOR ALL YOU DO</div></div>
        <div style="display:flex;justify-content:center;gap:4mm">${['heart', 'star', 'sun', 'flower', 'heart'].map((m) => sprite(m, T, 14)).join('')}</div>
        <div style="width:140mm;margin:0 auto">${field('To')}</div>
        <div class="grow" style="display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(8,1fr);gap:2mm;background:#fff;border:0.8mm solid #1d1d1f;padding:3mm">${Array.from({ length: 32 }, () => '<div style="border-bottom:0.4mm dashed #aaa"></div>').join('')}</div>
        <div class="px center muted" style="font-size:8pt">${esc(clsLine(c, 'WITH LOVE FROM OUR CLASS'))}</div>
      </div>`,
    },
    {
      key: 'reflect',
      name: 'Reflection',
      note: 'After the letters are delivered.',
      html: (c) => `${head(clsLine(c, K), 'After we said thank you', 'Think about how it felt to show gratitude.')}
        ${fields('Name', 'Date')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">
        ${card('I WROTE TO', lines(1, 8))}
        ${card('HOW I THINK THEY FELT WHEN THEY READ IT', lines(3, 8))}
        ${card('HOW I FELT', `<div style="display:flex;gap:8mm;font-size:13pt">☐ proud &nbsp; ☐ happy &nbsp; ☐ shy &nbsp; ☐ excited &nbsp; ☐ thankful</div>${lines(2, 8)}`)}
        ${card('SOMETHING NEW I LEARNT ABOUT THEIR JOB', lines(3, 8))}
        ${card('ONE WAY I WILL HELP OUR COMMUNITY HELPERS', `${lines(2, 8)}${checks(['Return my tray', 'Say "thank you" and "good morning"', 'Keep public places clean', 'Be patient and polite'])}`, 'soft')}
        </div>`,
    },
  ],
}
