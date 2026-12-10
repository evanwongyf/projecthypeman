/**
 * In-school class service projects. Each prints as a three-page A4 pack:
 * the project plan (goal, roles, week-by-week timeline), the materials,
 * safety checklist, teacher sign-off and progress log, and a reflection sheet
 * for each pupil.
 */
import { pixelArt } from '../missions/pixel'
import { a4Doc, esc, svgImg } from './a4'

export type ServiceProject = {
  key: string
  name: string
  motif: string
  levels: string
  weeks: number
  team: string
  summary: string
  goal: string
  roles: [string, string][]
  timeline: string[][]
  materials: string[]
  safety: string[]
  success: string[]
  reflection: string[]
}

export const PROJECTS: ServiceProject[] = [
  {
    key: 'tray',
    name: 'Tray Return Champions',
    motif: 'cup',
    levels: 'P2–P6',
    weeks: 3,
    team: 'Whole class, groups of 4',
    summary: 'Get more pupils to return trays and clear their tables at the canteen.',
    goal: 'Raise the number of trays returned at recess, measured before and after.',
    roles: [['Counters', 'Count trays left on tables at the end of recess'], ['Poster team', 'Make friendly reminder posters'], ['Ambassadors', 'Thank pupils who return trays'], ['Recorder', 'Keep the daily tally chart']],
    timeline: [['Count trays left behind for three days (before)', 'Get permission from the canteen staff and teacher'], ['Put up posters near the tray return', 'Ambassadors thank pupils at recess', 'Keep counting daily'], ['Count for three days (after)', 'Compare the numbers and share with the school', 'Thank the canteen staff']],
    materials: ['A4 paper and markers for posters', 'Blu-tack', 'Tally chart and clipboard', 'Thank-you stickers (optional)'],
    safety: ['Do not touch other people\'s food or cutlery', 'Stay away from hot food stalls', 'Walk, do not run, in the canteen', 'Ambassadors speak politely and never scold'],
    success: ['Fewer trays are left on tables after the project', 'Posters are neat and friendly', 'Canteen staff notice the difference'],
    reflection: ['What did you notice about how people treated the canteen?', 'Which part of the project made the biggest difference?', 'How did it feel to thank people for doing the right thing?', 'How will you keep this habit going?'],
  },
  {
    key: 'garden',
    name: 'School Garden Revamp',
    motif: 'plant',
    levels: 'P3–P6',
    weeks: 4,
    team: 'Groups of 5',
    summary: 'Tidy, replant and label a corner of the school garden.',
    goal: 'Turn one garden bed into a neat, labelled, healthy space that juniors can enjoy.',
    roles: [['Planner', 'Draws the garden plan'], ['Planters', 'Prepare soil and plant'], ['Labellers', 'Make plant name signs'], ['Carers', 'Water and check plants on a roster']],
    timeline: [['Visit the garden with the teacher or gardener', 'Choose a bed and draw a plan'], ['Clear weeds and loosen the soil with supervision', 'Collect seedlings or cuttings'], ['Plant and water', 'Make and put up labels'], ['Set up a watering roster', 'Show a junior class the garden']],
    materials: ['Gloves', 'Small trowels', 'Watering cans', 'Seedlings or cuttings (with the gardener\'s approval)', 'Ice-cream sticks or card for labels'],
    safety: ['Always wear gloves', 'An adult must be present', 'Wash hands after gardening', 'Watch for ants, bees and sharp tools', 'Drink water and wear a cap on hot days'],
    success: ['The bed is weeded and planted', 'Every plant has a label', 'The roster runs for at least two weeks'],
    reflection: ['What did you learn about looking after plants?', 'What was hardest about the work?', 'How did your group share the jobs?', 'How will juniors benefit from the garden?'],
  },
  {
    key: 'library',
    name: 'Book Doctors',
    motif: 'book',
    levels: 'P3–P6',
    weeks: 3,
    team: 'Groups of 4',
    summary: 'Repair torn books and reorganise the class or school library shelves.',
    goal: 'Repair damaged books and leave the shelves sorted and labelled.',
    roles: [['Sorters', 'Sort books by type or level'], ['Doctors', 'Repair torn pages and covers'], ['Labellers', 'Make shelf labels'], ['Recorder', 'List books repaired']],
    timeline: [['Ask the librarian which shelves need help', 'Sort out damaged books'], ['Repair books with tape', 'Sort the shelves'], ['Label the shelves', 'Show the class how to keep them neat']],
    materials: ['Clear book tape', 'Scissors (child-safe)', 'Card for labels', 'Markers', 'A list sheet'],
    safety: ['Use child-safe scissors only', 'Lift books in small stacks', 'Do not climb shelves; ask an adult', 'Handle old books gently'],
    success: ['At least 20 books repaired', 'Shelves are sorted and labelled', 'The librarian is happy with the work'],
    reflection: ['Why do shared books need looking after?', 'What did you enjoy most?', 'How did your group make decisions?', 'How can our class keep the library neat?'],
  },
  {
    key: 'recycling',
    name: 'Recycling Station Squad',
    motif: 'bottle',
    levels: 'P3–P6',
    weeks: 4,
    team: 'Whole class, groups of 4',
    summary: 'Help the school recycle properly by teaching what goes in the blue bin.',
    goal: 'Reduce wrong items in the recycling bins on your level.',
    roles: [['Inspectors', 'Check bins for wrong items (with gloves)'], ['Teachers', 'Give short talks to other classes'], ['Designers', 'Make clear bin signs'], ['Data team', 'Record what is found each week']],
    timeline: [['Learn what can and cannot be recycled', 'Check the bins and record wrong items'], ['Design clear signs with pictures', 'Put them up with permission'], ['Give two-minute talks to other classes', 'Keep checking the bins'], ['Compare the results', 'Share findings at assembly or on a board']],
    materials: ['Gloves', 'Recording sheet', 'A4 paper, markers and laminated signs', 'Pictures of recyclable items'],
    safety: ['Wear gloves; never touch sharp items', 'Do not reach deep into bins', 'Wash hands after checking', 'An adult supervises bin checks'],
    success: ['Fewer wrong items in the bins', 'Every bin on the level has a clear sign', 'At least three classes hear the talk'],
    reflection: ['What surprised you about what people throw away?', 'How did you explain recycling to others?', 'What change made the biggest difference?', 'What will you do differently at home?'],
  },
  {
    key: 'thanks',
    name: 'Thank-You Wall',
    motif: 'letter',
    levels: 'P1–P6',
    weeks: 2,
    team: 'Whole class',
    summary: 'Create a wall of thank-you notes for the school staff who help us every day.',
    goal: 'Thank every group of school staff: cleaners, guards, canteen, office and teachers.',
    roles: [['Writers', 'Write thank-you notes'], ['Artists', 'Draw and decorate'], ['Builders', 'Put the wall together'], ['Hosts', 'Invite the staff to see the wall']],
    timeline: [['List all the staff who help us', 'Write and decorate notes'], ['Build the wall in an agreed spot', 'Invite the staff and say thank you in person']],
    materials: ['Coloured paper and card', 'Markers and colour pencils', 'Mahjong paper or a notice board', 'Blu-tack or pins (adult to pin)'],
    safety: ['An adult pins anything high up', 'Use the agreed space only', 'Keep walkways clear'],
    success: ['Every staff group is thanked', 'Notes are sincere and specific', 'Staff come to see the wall'],
    reflection: ['Which staff member did you thank, and why?', 'What did you learn about their work?', 'How did they react?', 'How can we show thanks every day?'],
  },
  {
    key: 'games',
    name: 'Recess Games Corner',
    motif: 'puzzle',
    levels: 'P4–P6',
    weeks: 4,
    team: 'Groups of 4, on a roster',
    summary: 'Run a games corner at recess for junior pupils.',
    goal: 'Give juniors a safe, fun place to play and make friends at recess.',
    roles: [['Game masters', 'Teach and run games'], ['Keepers', 'Look after the games and pack up'], ['Welcomers', 'Invite children who are alone'], ['Recorder', 'Count how many play each day']],
    timeline: [['Choose games and get approval for a space', 'Collect or make games'], ['Practise explaining the rules', 'Make a sign and a roster'], ['Run the corner twice a week', 'Invite children who are alone'], ['Ask juniors for feedback', 'Hand the corner over to another class']],
    materials: ['Board games or cards', 'Box to store games', 'A sign', 'Roster sheet'],
    safety: ['Only safe games: no throwing or running games', 'Keep the area tidy', 'Tell a teacher if a child is hurt or upset', 'Pack up on time'],
    success: ['The corner runs as planned', 'Juniors come back to play', 'No games are lost or broken'],
    reflection: ['How did you make juniors feel welcome?', 'What did you learn about leading?', 'What was hard and how did you solve it?', 'Would you do it again? Why?'],
  },
  {
    key: 'reading',
    name: 'Reading Buddies',
    motif: 'book',
    levels: 'P4–P6 with P1–P2',
    weeks: 5,
    team: 'Pairs: one senior, one junior',
    summary: 'Read with a junior buddy once a week.',
    goal: 'Help juniors enjoy reading and grow in confidence.',
    roles: [['Buddy', 'Reads with one junior every week'], ['Librarian', 'Helps buddies choose books'], ['Recorder', 'Keeps the reading log'], ['Captain', 'Checks everyone has a buddy each week']],
    timeline: [['Meet your buddy and find out what they like', 'Choose a first book'], ['Read together; ask questions about the story', 'Fill the reading log'], ['Let your buddy read some pages', 'Praise their effort'], ['Try a harder book together', 'Make a bookmark for your buddy'], ['Final session: your buddy reads to you', 'Give your buddy a certificate']],
    materials: ['Picture books at the right level', 'Reading log', 'Card for bookmarks'],
    safety: ['Read in an agreed, supervised place', 'Be kind and patient; never laugh at mistakes', 'Tell a teacher if your buddy is upset'],
    success: ['Every session happens', 'Juniors read more confidently', 'Logs are filled every week'],
    reflection: ['What did your buddy enjoy?', 'How did you help when they were stuck?', 'What did you learn about patience?', 'How did your buddy change over five weeks?'],
  },
  {
    key: 'energy',
    name: 'Energy Saver Patrol',
    motif: 'bulb',
    levels: 'P3–P6',
    weeks: 3,
    team: 'Groups of 3, on a roster',
    summary: 'Check classrooms are not wasting electricity at recess and after school.',
    goal: 'Cut the number of rooms left with lights, fans or aircon on when empty.',
    roles: [['Patrollers', 'Check rooms with a teacher'], ['Reminder team', 'Leave friendly reminder cards'], ['Data team', 'Record rooms found with things left on'], ['Reporter', 'Shares results with the school']],
    timeline: [['Get approval and agree which rooms to check', 'Record a baseline for three days'], ['Leave reminder cards; switch off only with the teacher\'s OK', 'Keep recording'], ['Compare results', 'Present to the school or level']],
    materials: ['Clipboard and record sheet', 'Reminder cards', 'Stickers for switches (with approval)'],
    safety: ['Never touch electrical points or plugs', 'Only switch off with a teacher present', 'Do not enter rooms without permission', 'Walk in pairs or threes'],
    success: ['Fewer rooms left with things on', 'Every class gets a reminder', 'Results are shared'],
    reflection: ['Why does saving energy matter?', 'What did you notice about people\'s habits?', 'How did you remind people politely?', 'What will you do at home?'],
  },
  {
    key: 'lostfound',
    name: 'Lost and Found Reunion',
    motif: 'key',
    levels: 'P4–P6',
    weeks: 2,
    team: 'Groups of 4',
    summary: 'Help return lost items in the school lost and found to their owners.',
    goal: 'Return as many lost items as possible and help pupils label their things.',
    roles: [['Sorters', 'Sort items with the office staff'], ['Detectives', 'Check for names and class labels'], ['Announcers', 'Make a "Have you lost this?" display'], ['Label team', 'Teach classes to label belongings']],
    timeline: [['Sort the items with office staff', 'Find names and return labelled items'], ['Display unlabelled items with photos', 'Visit classes to share labelling tips']],
    materials: ['Gloves', 'Camera or tablet (school device)', 'Display board', 'Name label templates'],
    safety: ['Handle items only with staff present', 'Wear gloves for bottles and lunch boxes', 'Do not open bags without staff'],
    success: ['Items are returned to owners', 'The display is clear', 'Classes learn to label their things'],
    reflection: ['How did owners feel when they got items back?', 'Why is labelling useful?', 'What did you learn about honesty?', 'How could the school prevent lost items?'],
  },
  {
    key: 'kindness',
    name: 'Kindness Corridor',
    motif: 'heart',
    levels: 'P2–P6',
    weeks: 3,
    team: 'Whole class, groups of 4',
    summary: 'Brighten a school corridor with kindness posters and messages.',
    goal: 'Make a corridor full of kind, positive messages for everyone who walks by.',
    roles: [['Designers', 'Plan the posters'], ['Writers', 'Write short kind messages'], ['Artists', 'Decorate'], ['Installers', 'Put up posters with an adult']],
    timeline: [['Choose a corridor with the teacher', 'Brainstorm kind messages'], ['Make posters', 'Check spelling and messages'], ['Put up the posters with an adult', 'Invite another class to walk the corridor']],
    materials: ['A3 or A4 paper', 'Markers and paint', 'Blu-tack', 'Laminating (optional)'],
    safety: ['An adult puts up anything high', 'Keep paint in the art room', 'Do not block exits or walkways'],
    success: ['The corridor is decorated', 'Messages are kind and spelt correctly', 'Others enjoy the corridor'],
    reflection: ['Which message do you think helps most?', 'How did you work as a team?', 'How did others react?', 'How can words change how people feel?'],
  },
  {
    key: 'welcome',
    name: 'New Pupil Welcome Kit',
    motif: 'gift',
    levels: 'P3–P6',
    weeks: 3,
    team: 'Groups of 4',
    summary: 'Make welcome kits and a guide for pupils who join the school mid-year.',
    goal: 'Help new pupils feel at home from their first day.',
    roles: [['Map makers', 'Draw a simple school map'], ['Writers', 'Write a "Top 10 things to know"'], ['Artists', 'Decorate the kit'], ['Buddies', 'Volunteer to welcome new pupils']],
    timeline: [['List what new pupils need to know', 'Draw the map'], ['Write the guide', 'Put the kit together'], ['Give kits to the office', 'Sign up as welcome buddies']],
    materials: ['A4 paper and card', 'Markers', 'Envelopes or folders', 'A sample school timetable'],
    safety: ['Do not include personal information', 'Check the map with a teacher', 'Buddies meet new pupils with a teacher'],
    success: ['At least 5 kits are made', 'The guide is clear and correct', 'Buddies are ready'],
    reflection: ['How did you feel on your first day?', 'What did you include and why?', 'How will you welcome a new pupil?', 'What makes a school feel like home?'],
  },
  {
    key: 'clean',
    name: 'Clean and Green Classroom Day',
    motif: 'broom',
    levels: 'P1–P6',
    weeks: 1,
    team: 'Whole class',
    summary: 'A deep clean of the classroom, with plants and a fresh class display.',
    goal: 'Leave the classroom cleaner, greener and brighter than before.',
    roles: [['Sweepers', 'Sweep and mop'], ['Wipers', 'Wipe desks, chairs and windows'], ['Sorters', 'Tidy shelves and cupboards'], ['Green team', 'Add plants and a new display']],
    timeline: [['Plan the jobs and bring materials', 'Clean together for one period', 'Add plants and a display', 'Take before and after photos']],
    materials: ['Cloths and pails', 'Brooms and dustpans', 'Small potted plants', 'Paper for the display'],
    safety: ['No climbing on chairs or tables', 'Use only water and soap, no strong chemicals', 'Keep wet floors marked', 'Wash hands after cleaning'],
    success: ['Every corner is cleaned', 'Every pupil has a job', 'The class keeps it clean for a week'],
    reflection: ['How does a clean classroom make you feel?', 'What job did you do?', 'Why should we clean our own classroom?', 'How will we keep it clean?'],
  },
]

const art = (motif: string, i: number, cls = 'ga') => svgImg(pixelArt(motif, i), cls)

function head(p: ServiceProject, i: number, sub: string): string {
  return `<header class="sh"><div class="sh-art">${art(p.motif, 200 + i * 7)}</div><div class="sh-t"><div class="px sh-k">CLASS SERVICE PROJECT · ${esc(sub)}</div><h1>${esc(p.name)}</h1><div class="sh-meta"><span>${esc(p.levels)}</span><span>${p.weeks} week${p.weeks === 1 ? '' : 's'}</span><span>${esc(p.team)}</span></div></div></header>`
}

function planPage(p: ServiceProject, i: number, cls: string): string {
  return `<div class="pg">${head(p, i, 'PLAN')}
    <div class="row2"><div class="field">Class: <i>${esc(cls)}</i></div><div class="field">Group: <i></i></div></div>
    <div class="card"><div class="px ch">WHAT WE WILL DO</div><p>${esc(p.summary)}</p><div class="px ch">OUR GOAL</div><p>${esc(p.goal)}</p></div>
    <div class="card"><div class="px ch">ROLES</div><table class="t"><thead><tr><th>Role</th><th>Job</th><th style="width:48mm">Name(s)</th></tr></thead><tbody>${p.roles.map(([r, j]) => `<tr><td><b>${esc(r)}</b></td><td>${esc(j)}</td><td></td></tr>`).join('')}</tbody></table></div>
    <div class="card grow"><div class="px ch">TIMELINE</div><table class="t"><thead><tr><th style="width:18mm">Week</th><th>Tasks</th><th style="width:16mm">Done</th></tr></thead><tbody>${p.timeline.map((w, k) => w.map((task, n) => `<tr>${n === 0 ? `<td rowspan="${w.length}" class="wk">${k + 1}</td>` : ''}<td>${esc(task)}</td><td class="tick"><span></span></td></tr>`).join('')).join('')}</tbody></table></div>
    <div class="card"><div class="px ch">WE SUCCEED WHEN</div><ul class="chk">${p.success.map((x) => `<li><span></span>${esc(x)}</li>`).join('')}</ul></div>
  </div>`
}

function safetyPage(p: ServiceProject, i: number): string {
  return `<div class="pg">${head(p, i, 'SAFETY AND PROGRESS')}
    <div class="row2 top">
      <div class="card"><div class="px ch">MATERIALS</div><ul class="chk">${p.materials.map((x) => `<li><span></span>${esc(x)}</li>`).join('')}</ul></div>
      <div class="card"><div class="px ch">SAFETY CHECKLIST</div><ul class="chk">${p.safety.map((x) => `<li><span></span>${esc(x)}</li>`).join('')}</ul></div>
    </div>
    <div class="card sign"><div class="px ch">TEACHER APPROVAL</div><p>We have read the safety checklist and will follow it. An adult knows where and when we are working.</p><div class="row2"><div class="field">Teacher: <i></i></div><div class="field">Date: <i></i></div></div><div class="field">Signature: <i></i></div></div>
    <div class="card grow"><div class="px ch">PROGRESS LOG</div><table class="t log"><thead><tr><th style="width:24mm">Date</th><th>What we did</th><th>Next step</th></tr></thead><tbody>${Array.from({ length: 8 }, () => '<tr><td></td><td></td><td></td></tr>').join('')}</tbody></table></div>
  </div>`
}

function reflectPage(p: ServiceProject, i: number): string {
  const star = '<span class="star">☆</span>'
  return `<div class="pg">${head(p, i, 'MY REFLECTION')}
    <div class="row2"><div class="field">Name: <i></i></div><div class="field">Class: <i></i></div></div>
    <div class="field">My role: <i></i></div>
    ${p.reflection.map((q, k) => `<div class="card q"><div class="qh"><span class="px qn">${k + 1}</span>${esc(q)}</div><div class="lines"><i></i><i></i><i></i></div></div>`).join('')}
    <div class="card"><div class="px ch">COLOUR THE STARS</div>${['How well did I do my part?', 'How well did our group work together?', 'How much did we help others?'].map((x) => `<div class="rate"><span>${esc(x)}</span><span class="stars">${star.repeat(5)}</span></div>`).join('')}</div>
  </div>`
}

const CSS = `
.pg { position: absolute; inset: 0; padding: 11mm 12mm 10mm; display: flex; flex-direction: column; gap: 4mm; font-size: 11.5pt; font-family: 'Trebuchet MS', Arial, sans-serif; }
.sh h1 { font-family: 'Pixelify Sans', sans-serif; }
.ga { display: block; width: 100%; height: 100%; image-rendering: pixelated; }
.sh { display: flex; gap: 5mm; align-items: center; background: #13306e; color: #fff; padding: 5mm 6mm; border: 1mm solid #0b1d44; box-shadow: 1.4mm 1.4mm 0 #0b1d44; }
.sh-art { width: 26mm; height: 26mm; flex-shrink: 0; background: #fff; border: 1mm solid #0b1d44; }
.sh-k { font-size: 6.5pt; letter-spacing: 0.08em; color: #ffd166; }
.sh h1 { margin: 2mm 0; font-size: 22pt; line-height: 1.1; }
.sh-meta { display: flex; gap: 2mm; flex-wrap: wrap; }
.sh-meta span { font-size: 10pt; background: rgba(255,255,255,.16); padding: 0.6mm 2.4mm; }
.row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; }
.row2.top { align-items: start; }
.field { display: flex; align-items: flex-end; gap: 2mm; font-weight: 600; }
.field i { flex: 1; border-bottom: 0.4mm solid #333; min-height: 6mm; font-style: normal; font-weight: 400; }
.card { border: 0.8mm solid #1d1d1f; padding: 3.5mm 4.5mm; background: #fff; }
.card.grow { flex: 1; }
.card p { margin: 0 0 2.5mm; line-height: 1.35; }
.ch { font-size: 7.5pt; color: #2563eb; margin-bottom: 2.2mm; }
.t { width: 100%; border-collapse: collapse; font-size: 10.5pt; }
.t th, .t td { border: 0.4mm solid #1d1d1f; padding: 1.6mm 2.2mm; text-align: left; vertical-align: top; }
.t th { background: #e3edff; font-size: 9.5pt; }
.t td.wk { text-align: center; font-weight: 700; font-size: 13pt; background: #f6f8ff; }
.t td.tick span { display: block; width: 5mm; height: 5mm; border: 0.5mm solid #1d1d1f; margin: 0 auto; }
.t.log td { height: 11mm; }
.chk { list-style: none; margin: 0; padding: 0; display: grid; gap: 1.8mm; }
.chk li { display: flex; gap: 2.5mm; align-items: flex-start; line-height: 1.3; }
.chk li span { width: 4.5mm; height: 4.5mm; border: 0.5mm solid #1d1d1f; flex-shrink: 0; margin-top: 0.4mm; }
.sign { display: grid; gap: 3mm; }
.sign p { margin: 0; }
.q { padding: 3mm 4.5mm; }
.qh { display: flex; gap: 3mm; align-items: baseline; font-weight: 600; }
.qn { font-size: 8pt; color: #2563eb; }
.lines { display: grid; gap: 0; margin-top: 1mm; }
.lines i { display: block; height: 8.5mm; border-bottom: 0.35mm solid #888; }
.rate { display: flex; justify-content: space-between; align-items: center; padding: 1.4mm 0; border-bottom: 0.3mm dashed #ccc; }
.rate:last-child { border-bottom: 0; }
.stars { display: flex; gap: 2mm; }
.star { font-size: 20pt; line-height: 1; color: #333; }
`

export function serviceDoc(keys: string[], cls = '', copies = 1): string {
  const pages: string[] = []
  PROJECTS.forEach((p, i) => {
    if (!keys.includes(p.key)) return
    pages.push(planPage(p, i, cls), safetyPage(p, i))
    for (let c = 0; c < copies; c++) pages.push(reflectPage(p, i))
  })
  return a4Doc('Class service projects', pages, CSS)
}
