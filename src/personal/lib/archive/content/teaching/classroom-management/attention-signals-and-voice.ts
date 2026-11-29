import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Two instruments do most of the work of running a room, and neither is written in any policy: the way you get thirty people to stop at once, and the way your voice carries authority without volume. Both are learnable, both are physical, and both are usually picked up by accident or not at all.',
  nutshell: [
    'An attention signal must be **one signal, taught, practised and never competed with**.',
    'Never talk over noise. **Wait, scan, and start when it is silent** — every exception teaches that your instruction can be ignored.',
    'Voice: **lower pitch, slower pace, shorter sentences, and pauses**. Volume is the least useful variable.',
    'Use the **formal register** for instructions and the **informal** for relationship, and switch deliberately.',
    'Protect the instrument: teachers are at high risk of voice problems, and most of it is preventable.',
  ],
  sections: [
    {
      id: 'signal',
      title: 'The attention signal',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Pick one', body: 'A countdown, a raised hand, a chime, a clap pattern, a phrase. Any works. Two do not.' },
            { title: '2. Teach it explicitly', body: 'Tell them what it means, what they do (stop, hands empty, look), and how long they have.' },
            { title: '3. Practise it cold', body: 'Three times in the first lesson, when nothing is wrong. Practising a routine under calm conditions is what makes it available under hard ones.' },
            { title: '4. Wait every time', body: 'Give the signal, then wait for full silence. If you begin at ninety per cent, the signal degrades within a week.' },
            { title: '5. Acknowledge the response', body: '“Thank you — that was four seconds. Let’s make it three.” Treat speed as a measurable class record.' },
            { title: '6. Re-teach after breaks', body: 'Every holiday, every new term, thirty seconds. Cheaper than reclaiming it in March.' },
          ],
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Countdown', body: '“Five, four …” said calmly and at a fixed pace. Works well with younger classes; give the expectation at five, not at one.' },
            { title: 'Raised hand plus silence', body: 'Spreads visually. Silent, which suits practical rooms. Needs sightlines.' },
            { title: 'A single chime or bell', body: 'Cuts through noise in a workshop or hall. Keep it rare enough to stay meaningful.' },
            { title: 'A fixed phrase', body: '“Pens down, looking this way.” Always the same words; students stop parsing and start responding.' },
            { title: 'Lights', body: 'Good for practical rooms and very loud settings; avoid flashing for students with sensory or seizure concerns.' },
            { title: 'Standing still, saying nothing', body: 'The advanced version. Works once the class knows you will not continue until it is quiet.' },
          ],
        },
      ],
    },
    {
      id: 'voice',
      title: 'Using your voice',
      blocks: [
        {
          t: 'table',
          head: ['Variable', 'For instructions', 'For relationship', 'Avoid'],
          rows: [
            ['Pitch', 'Lower than conversational', 'Natural', 'Rising pitch — turns statements into questions'],
            ['Pace', 'Slow, with pauses', 'Normal', 'Fast, which reads as anxiety'],
            ['Volume', 'Just enough to reach the back', 'Quiet, close', 'Shouting — it raises the room’s baseline'],
            ['Length', 'Short sentences, one instruction at a time', 'Longer, conversational', 'Strings of instructions in one breath'],
            ['Body', 'Still, square on, open hands', 'Angled, at their level', 'Pacing, pointing, folded arms'],
            ['Eyes', 'Scan the whole room', 'Warm, direct', 'Fixed on one student during an instruction'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The pause is the technique', text: 'A two-second pause before an instruction gathers attention; a pause mid-sentence makes people listen for the end. Nothing else creates attention as cheaply, and almost no new teacher uses it.' },
      ],
    },
    {
      id: 'register',
      title: 'Switching register',
      blocks: [
        { t: 'p', text: 'Experienced teachers move between two modes and make the switch visible. The formal register — square stance, stillness, short sentences, lower pitch — says this is not negotiable. The informal — movement, warmth, humour, proximity — builds the relationship that makes the formal mode work. Problems come from using one when the other is needed: joking through an instruction, or using the hard voice for everything until it stops meaning anything.' },
        {
          t: 'example',
          title: 'A switch, in four lines',
          lines: [
            { label: 'Informal', text: '(moving between tables, lightly) “Go on then, convince me that answer is right …”' },
            { label: 'Switch', text: '(stops, stands square, pauses) ' },
            { label: 'Formal', text: '“Everyone. Pens down. Looking this way.” (waits for silence) “Thirty seconds, then we move to the next section.”' },
            { label: 'Back', text: '(moving again, lighter) “Right — who wants to argue with Sam’s answer?”' },
          ],
        },
      ],
    },
    {
      id: 'care',
      title: 'Looking after your voice',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Drink water through the day; a dry larynx is the main cause of strain.',
            'Project from the diaphragm, not the throat: breath support, not squeezing.',
            'Never shout over noise. Use the signal and wait.',
            'Stand so your voice has a straight path; do not talk while facing the board.',
            'Avoid throat clearing when hoarse — it is an abrasive action; sip and swallow instead.',
            'Rest it when ill; teaching through laryngitis is how short problems become chronic ones.',
            'Use a microphone in halls and large practical spaces without embarrassment.',
            'Persistent hoarseness beyond two or three weeks needs a doctor, not a lozenge.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'Why it matters professionally', text: 'Occupational voice disorders are substantially more common among teachers than in the general working population, and they are a recognised cause of absence and of leaving the profession. It is one of the few occupational health risks of the job that is almost entirely preventable with technique.' },
      ],
    },
  ],
  sources: [
    'Rogers, B. (2015). Classroom Behaviour, 4th edition. Sage.',
    'Lemov, D. (2021). Teach Like a Champion 3.0 — strong voice and the 100 per cent techniques.',
    'Roy, N. et al. (2004). Prevalence of voice disorders in teachers and the general population. Journal of Speech, Language and Hearing Research.',
    'Wong, H. K. & Wong, R. T. (2018). The First Days of School.',
  ],
  related: ['teaching/classroom-management/routines-and-procedures', 'teaching/classroom-management/proactive-strategies', 'teaching/classroom-management/scripts-bank', 'teaching/classroom-management/space-seating-and-technology'],
}

export default guide
