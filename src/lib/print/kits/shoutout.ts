/** Shout-Out Board Kit: a class board where pupils and teachers recognise good deeds and values. */
import { card, checks, clsLine, cuts, esc, field, fields, head, icon, lines, poster, sprite, steps, table, type Kit } from '../kit'

const T = { main: '#f2762e', dark: '#7a2e05', light: '#fff0e4', accent: '#3a86ff' }
const K = 'SHOUT-OUT BOARD'

const VALUES: [string, string, string][] = [
  ['RESPECT', 'hand', 'for treating others well'],
  ['RESPONSIBILITY', 'key', 'for doing your part'],
  ['RESILIENCE', 'plant', 'for not giving up'],
  ['INTEGRITY', 'star', 'for doing the right thing'],
  ['CARE', 'heart', 'for helping and being kind'],
  ['HARMONY', 'globe', 'for including everyone'],
]

const shoutCard = (title: string, m: string, i: number, extra = '') =>
  `<div style="display:flex;align-items:center;gap:2.5mm">${icon(m, i, 11)}<span class="px" style="font-size:9pt;color:var(--dk)">${esc(title)}</span></div>
   ${field('To')}<div class="small"><b>Shout-out for:</b></div>${lines(2, 7)}${extra}${field('From')}`

export const SHOUTOUT: Kit = {
  key: 'shoutout',
  name: 'Shout-Out Board Kit',
  blurb: 'Banner, shout-out cards for every value, kindness tickets, a weekly certificate, tally trackers and cut-outs for a class recognition wall.',
  theme: T,
  motif: 'chat',
  templates: [
    {
      key: 'banner1',
      name: 'Banner (left half)',
      note: 'Print both halves; place side by side to read SHOUT-OUTS!',
      html: () => `<div class="grow" style="display:flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:14mm;background:var(--m);border:2mm solid var(--dk);border-right:0.6mm dashed #fff;padding-right:4mm">
        <div style="display:flex;gap:6mm">${sprite('star', T, 26)}${sprite('heart', T, 26)}</div>
        <span class="px" style="font-size:66pt;color:#fff;text-shadow:2mm 2mm 0 var(--dk);line-height:1.6">SHO</span>
        <span class="px" style="font-size:66pt;color:#fff;text-shadow:2mm 2mm 0 var(--dk);line-height:1.6">OUT</span>
        <div class="px" style="font-size:10pt;color:#fff">OUR CLASS</div>
      </div>`,
    },
    {
      key: 'banner2',
      name: 'Banner (right half)',
      note: 'Print both halves; place side by side to read SHOUT-OUTS!',
      html: () => `<div class="grow" style="display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:14mm;background:var(--m);border:2mm solid var(--dk);border-left:0.6mm dashed #fff;padding-left:4mm">
        <div style="display:flex;gap:6mm">${sprite('chat', T, 26)}${sprite('trophy', T, 26)}</div>
        <span class="px" style="font-size:66pt;color:#fff;text-shadow:2mm 2mm 0 var(--dk);line-height:1.6">UT-</span>
        <span class="px" style="font-size:66pt;color:#fff;text-shadow:2mm 2mm 0 var(--dk);line-height:1.6">S!</span>
        <div class="px" style="font-size:10pt;color:#fff">CELEBRATES YOU</div>
      </div>`,
    },
    {
      key: 'cards',
      name: 'Shout-out cards (6)',
      note: 'General cards for anyone.',
      html: (c) => `${head(clsLine(c, K), 'Shout-out cards', 'Write one, pin it on the board!')}
        ${cuts(2, 3, Array.from({ length: 6 }, (_, i) => shoutCard('SHOUT-OUT!', ['star', 'chat', 'heart', 'trophy', 'sun', 'smile'][i], 300 + i)))}`,
    },
    {
      key: 'values',
      name: 'Value shout-outs (6)',
      note: 'One card per school value.',
      html: (c) => `${head(clsLine(c, K), 'Value shout-outs', 'Name the value you saw in action.')}
        ${cuts(2, 3, VALUES.map(([v, m, d], i) => `<div style="display:flex;align-items:center;gap:2.5mm">${icon(m, 320 + i, 11)}<div><span class="px" style="font-size:9pt;color:var(--dk)">${v}</span><div class="small muted">${d}</div></div></div>${field('To')}<div class="small"><b>I saw you:</b></div>${lines(2, 7)}${field('From')}`))}`,
    },
    {
      key: 'thanks',
      name: 'Thank-you shout-outs (8)',
      note: 'Smaller thank-you notes.',
      html: (c) => `${head(clsLine(c, K), 'Thank you!', 'Say thanks for something someone did.')}
        ${cuts(2, 4, Array.from({ length: 8 }, (_, i) => `<div style="display:flex;align-items:center;gap:2mm">${icon('heart', 340 + i, 8)}<span class="px" style="font-size:8pt;color:var(--dk)">THANK YOU</span></div>${field('To')}<div class="small">Thank you for…</div>${lines(1, 7)}${field('From')}`))}`,
    },
    {
      key: 'teacher',
      name: 'Teacher praise notes (4)',
      note: 'Teacher-to-pupil notes to take home.',
      html: (c) => `${head(clsLine(c, K), 'A note from your teacher', 'Specific praise to take home and show your family.')}
        ${cuts(2, 2, Array.from({ length: 4 }, (_, i) => `<div style="display:flex;align-items:center;gap:3mm">${sprite(['trophy', 'star', 'sun', 'ribbon'][i], T, 14)}<span class="px" style="font-size:10pt;color:var(--dk)">GREAT WORK!</span></div>${field('Dear')}<div class="small"><b>Today I noticed that you</b></div>${lines(3, 8)}<div class="small"><b>This shows</b> ☐ respect ☐ responsibility ☐ resilience ☐ integrity ☐ care ☐ harmony</div>${field('Teacher')}${field('Date')}`))}`,
    },
    {
      key: 'staff',
      name: 'Shout-outs for school staff (4)',
      note: 'For cleaners, canteen, security, office staff.',
      html: (c) => `${head(clsLine(c, K), 'Shout-outs for our school heroes', 'Thank the people who keep our school running.')}
        ${cuts(2, 2, [['Cleaners', 'broom'], ['Canteen stall holders', 'bowl'], ['Security officers', 'key'], ['Office staff', 'letter']].map(([w, m], i) => `<div style="display:flex;align-items:center;gap:3mm">${icon(m, 360 + i, 13)}<div><span class="px" style="font-size:8pt;color:var(--dk)">FOR OUR</span><div class="big"><b>${w}</b></div></div></div>${field('Dear')}<div class="small">Thank you for…</div>${lines(3, 8)}<div class="small">It makes our school better because…</div>${lines(2, 8)}${field('From')}`))}`,
    },
    {
      key: 'weekly',
      name: 'Weekly round-up',
      note: 'Read out on Friday.',
      html: (c) => `${head(clsLine(c, K), 'This week\'s shout-outs', 'Collect the week\'s cards and record them here.')}
        ${fields('Week of', 'Recorded by')}
        <div class="grow">${table(['Day', 'Who', 'Shout-out for', 'Value', 'From'], ['Mon', 'Mon', 'Tue', 'Tue', 'Wed', 'Wed', 'Thu', 'Thu', 'Fri', 'Fri', '', '', '', ''].map((d) => [`<b>${d}</b>`, '', '', '', '']), ['16mm', '34mm', '', '28mm', '30mm'], 13)}</div>`,
    },
    {
      key: 'cert',
      name: 'Shout-out of the week certificate',
      note: 'Award for the best shout-out.',
      html: (c) => `<div class="grow fill" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7mm;border:3mm double var(--dk);outline:1.2mm solid var(--m);outline-offset:-6mm;padding:16mm;text-align:center">
        <div style="display:flex;gap:6mm">${sprite('star', T, 22)}${sprite('trophy', T, 30)}${sprite('star', T, 22)}</div>
        ${poster('SHOUT-OUT', 34)}${poster('OF THE WEEK', 26)}
        <div class="px muted">${esc(clsLine(c, 'PRESENTED TO'))}</div>
        <div style="width:140mm;border-bottom:0.6mm solid #333;height:14mm"></div>
        <div style="font-size:14pt">for</div>
        <div style="width:150mm">${lines(3, 10)}</div>
        <div class="g2" style="width:150mm;gap:14mm;margin-top:6mm">${field('Teacher')}${field('Date')}</div>
      </div>`,
    },
    {
      key: 'tally',
      name: 'Value tally tracker',
      note: 'Colour a box for every shout-out.',
      html: (c) => `${head(clsLine(c, K), 'Our values tally', 'Colour one box for every shout-out about each value. Which value will win this month?')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:3mm">${VALUES.map(([v, m], i) => `<div class="row" style="flex:1;align-items:center"><div style="flex:0 0 46mm;display:flex;align-items:center;gap:2mm">${icon(m, 380 + i, 11)}<span class="px" style="font-size:7.5pt">${v}</span></div><div style="display:grid;grid-template-columns:repeat(15,1fr);gap:1mm;height:100%;max-height:22mm">${Array.from({ length: 30 }, () => '<span style="border:0.5mm solid #1d1d1f"></span>').join('')}</div></div>`).join('')}</div>
        ${fields('Month', 'Winning value')}`,
    },
    {
      key: 'tickets',
      name: 'Caught being kind tickets (12)',
      note: 'Quick tickets for on-the-spot praise.',
      html: (c) => `${head(clsLine(c, K), 'Caught being kind!', 'Hand one out the moment you see kindness.')}
        ${cuts(3, 4, Array.from({ length: 12 }, (_, i) => `<div style="display:flex;justify-content:space-between;align-items:center">${icon(['heart', 'smile', 'star', 'hand'][i % 4], 400 + i, 9)}<span class="px" style="font-size:7pt;color:var(--dk)">No. ${String(i + 1).padStart(3, '0')}</span></div><span class="px" style="font-size:8pt">CAUGHT BEING KIND!</span>${field('Name')}<div class="small">I saw you</div>${lines(1, 7)}`))}`,
    },
    {
      key: 'team',
      name: 'Team shout-out',
      note: 'For a group that worked well together.',
      html: (c) => `${head(clsLine(c, K), 'Team shout-out!', 'For a group that worked brilliantly together.', sprite('puzzle', T, 18))}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">
        ${card('OUR TEAM', `${field('Team name')}<div class="g2">${Array.from({ length: 6 }, (_, i) => field(`Member ${i + 1}`)).join('')}</div>`)}
        ${card('WHAT THE TEAM DID', lines(4, 9))}
        <div class="g2">${card('HOW THEY WORKED TOGETHER', checks(['Listened to each other', 'Shared the work fairly', 'Encouraged each other', 'Solved problems calmly', 'Included everyone']), 'soft')}${card('SHOUT-OUT FROM', `${field('Name')}${field('Date')}<div class="center">${sprite('trophy', T, 26)}</div>`, 'soft')}</div>
        </div>`,
    },
    {
      key: 'howto',
      name: 'How our board works',
      note: 'Rules poster for the board.',
      html: (c) => `${head(clsLine(c, K), 'How our shout-out board works', 'Notice good things. Say them out loud. Pin them up.')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:5mm">
        ${steps(['<b class="big">Notice</b><br>See someone doing something kind, brave, helpful or hard-working.', '<b class="big">Write</b><br>Take a card. Write who, what they did and which value it shows.', '<b class="big">Pin</b><br>Pin it on the board, or drop it in the shout-out box.', '<b class="big">Share</b><br>On Friday we read the shout-outs aloud and choose the Shout-Out of the Week.'])}
        ${card('GOOD SHOUT-OUTS ARE', `<div class="g2">${checks(['Specific: say exactly what they did', 'True: it really happened', 'Kind: no jokes or teasing'])}${checks(['For everyone, not only best friends', 'About effort, not just results', 'Signed with your name'])}</div>`, 'soft shadow')}
        </div>`,
    },
    {
      key: 'starters',
      name: 'Sentence starters poster',
      note: 'Help pupils write specific praise.',
      html: (c) => `${head(clsLine(c, K), 'What can I write?', 'Use a starter to make your shout-out specific.')}
        <div class="grow g2" style="grid-template-rows:repeat(5,1fr)">${['I noticed that you…', 'Thank you for helping me when…', 'You were brave when you…', 'You showed respect by…', 'I liked how you never gave up on…', 'You made someone feel included by…', 'You were honest when…', 'You took responsibility for…', 'Our class is better because you…', 'You inspired me to…'].map((s, i) => `<div class="cd shadow" style="justify-content:center;flex-direction:row;align-items:center;gap:3mm">${icon('chat', 420 + i, 10)}<b style="font-size:14pt">${s}</b></div>`).join('')}</div>`,
    },
    {
      key: 'champions',
      name: 'Monthly champions',
      note: 'A value champion each month.',
      html: (c) => `${head(clsLine(c, K), 'Our value champions', 'One champion per month, chosen from the shout-outs.')}
        <div class="grow g3" style="grid-template-rows:repeat(4,1fr)">${['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV'].map((mo) => `<div class="cd" style="align-items:center;gap:1.5mm"><span class="tag">${mo}</span><div class="dr" style="width:24mm;height:24mm"><span>photo</span></div>${field('')}<div class="small muted">Value: ________</div></div>`).join('')}<div class="cd soft" style="grid-column:span 2;align-items:center;justify-content:center">${sprite('trophy', T, 26)}<span class="px" style="font-size:10pt">OUR CHAMPIONS</span></div></div>`,
    },
    {
      key: 'self',
      name: 'Shout-out to myself',
      note: 'Recognise your own effort.',
      html: (c) => `${head(clsLine(c, K), 'A shout-out to ME!', 'It is good to be proud of your own effort, too.', sprite('smile', T, 18))}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm">
        ${fields('Name', 'Date')}
        ${card('THIS WEEK I AM PROUD THAT I', lines(4, 9))}
        ${card('IT WAS HARD BECAUSE', lines(3, 9))}
        ${card('I KEPT GOING BY', lines(3, 9))}
        <div class="g2">${card('THE VALUE I SHOWED', checks(VALUES.slice(0, 3).map((v) => v[0].toLowerCase())) + checks(VALUES.slice(3).map((v) => v[0].toLowerCase())))}<div class="cd soft" style="align-items:center;justify-content:center">${sprite('star', T, 36)}<b>Well done, me!</b></div></div>
        </div>`,
    },
    {
      key: 'family',
      name: 'Family shout-out (take home)',
      note: 'Families send praise back to class.',
      html: (c) => `${head(clsLine(c, 'TAKE HOME'), 'Family shout-out', 'Families: tell us something great your child did at home!')}
        <div class="grow fill" style="display:flex;flex-direction:column;gap:4mm;font-size:12.5pt">
        <p style="margin:0">Dear Parents and Guardians, our class has a Shout-Out Board where we celebrate good values. We would love to add shout-outs from home. Please fill this in with your child and return it to school.</p>
        ${fields('Child\'s name', 'Class')}
        ${card('AT HOME, MY CHILD', lines(4, 9))}
        ${card('THIS SHOWS', `<div class="g3">${VALUES.map((v) => `<span>☐ ${v[0].charAt(0) + v[0].slice(1).toLowerCase()}</span>`).join('')}</div>`)}
        ${card('A MESSAGE FOR MY CHILD', lines(3, 9))}
        <div class="g2" style="margin-top:auto">${field('From')}${field('Date')}</div>
        </div>`,
    },
    {
      key: 'checklist',
      name: 'Class shout-out challenge',
      note: 'Make sure everyone gets a shout-out.',
      html: (c) => `${head(clsLine(c, K), 'Everyone gets a shout-out!', 'Tick each classmate once they have received a shout-out this term. Can we fill the list?')}
        <div class="grow">${table(['No.', 'Name', '✓', 'No.', 'Name', '✓'], Array.from({ length: 20 }, (_, i) => [`${i + 1}`, '', '', `${i + 21}`, '', '']), ['11mm', '', '11mm', '11mm', '', '11mm'], 11)}</div>`,
    },
    {
      key: 'bubbles',
      name: 'Speech bubble cut-outs (6)',
      note: 'Decorative bubbles for the board.',
      html: (c) => `${head(clsLine(c, K), 'Speech bubbles', 'Cut out. Write a shout-out inside.')}
        <div class="grow g2" style="grid-template-rows:repeat(3,1fr);gap:7mm">${Array.from({ length: 6 }, (_, i) => `<div style="position:relative;border:0.9mm solid #1d1d1f;border-radius:${i % 2 ? '50%' : '9mm'};background:${i % 3 === 0 ? 'var(--lt)' : '#fff'};display:flex;flex-direction:column;justify-content:center;padding:6mm 10mm;margin-bottom:6mm">${lines(3, 8)}<span style="position:absolute;bottom:-6mm;${i % 2 ? 'right' : 'left'}:14mm;width:0;height:0;border-left:4mm solid transparent;border-right:4mm solid transparent;border-top:6mm solid #1d1d1f"></span></div>`).join('')}</div>`,
    },
    {
      key: 'stars',
      name: 'Pixel star cut-outs (6)',
      note: 'Big stars to decorate the board.',
      html: (c) => `${head(clsLine(c, K), 'Pixel stars', 'Cut out and colour. Write a name in the middle.')}
        <div class="grow g2" style="grid-template-rows:repeat(3,1fr);place-items:center">${Array.from({ length: 6 }, () => sprite('star', { ...T, main: '#ffffff', accent: '#ffffff', light: '#ffffff' }, 72)).join('')}</div>`,
    },
  ],
}
