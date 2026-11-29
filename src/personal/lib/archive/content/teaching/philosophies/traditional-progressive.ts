import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'The argument between traditional and progressive education is the longest-running in the field, it is conducted largely between caricatures, and almost every teacher is a mixture. This page sets out what each side actually claims, where the evidence lands on each disputed question, and which parts of the disagreement are empirical and which are about values.',
  nutshell: [
    'The division is really **four separate arguments**: about knowledge, about methods, about the child’s role, and about the purpose of school.',
    'On **methods for novices**, the evidence favours the traditional side: explicit instruction beats minimal guidance.',
    'On **motivation, relevance and agency**, the progressive side names real problems that explicit instruction does not solve.',
    'Much of the public argument is about **behaviour and authority**, which is a separable question from pedagogy.',
    'The defensible position is **not a compromise but a sequence**: explicit teaching of components, then increasing autonomy as knowledge grows.',
  ],
  sections: [
    {
      id: 'four',
      title: 'Four arguments, not one',
      blocks: [
        {
          t: 'table',
          head: ['Question', 'Traditional answer', 'Progressive answer', 'Where the evidence sits'],
          rows: [
            ['What is worth knowing?', 'A shared body of powerful knowledge, chosen by adults', 'Knowledge that connects to the child’s experience and questions', 'A values question, not an empirical one — though knowledge clearly enables later learning'],
            ['How should it be taught?', 'Explicitly, in sequence, with practice', 'Through inquiry, projects and discovery', 'Favours explicit instruction for novices; guided inquiry works once knowledge is secure'],
            ['What is the child’s role?', 'To attend, practise and master', 'To construct, choose and explore', 'Both: cognitive activity is essential, physical or choice-based activity is not sufficient'],
            ['What is school for?', 'Transmission of culture; preparation for examinations and work', 'Development of the whole person; democratic participation', 'A values question; both are defensible and most systems want both'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The caricatures', text: 'Progressives are accused of letting children discover everything for themselves while the teacher watches; traditionalists of silent rows reciting dates. Neither describes many real classrooms, and both are used to avoid the more awkward middle questions.' },
      ],
    },
    {
      id: 'evidence',
      title: 'What the evidence actually settles',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Settled: guidance for novices', body: 'Minimal guidance underperforms explicit instruction for learners without prior knowledge. Kirschner, Sweller and Clark; the worked example effect; Project Follow Through.' },
            { title: 'Settled: knowledge enables thinking', body: 'Comprehension, problem solving and critical thinking are largely domain specific and depend on stored knowledge.' },
            { title: 'Settled: practice and retrieval', body: 'Spacing, retrieval and deliberate practice work. These are traditional in flavour and are not in dispute.' },
            { title: 'Not settled: how much inquiry, when', body: 'Guided inquiry has reasonable evidence once foundations are in place; the right balance by age and subject is genuinely open.' },
            { title: 'Not settled: curriculum content', body: 'Which knowledge is powerful, and whose, is a political and ethical argument that research cannot adjudicate.' },
            { title: 'Not settled: non-academic aims', body: 'Character, creativity, citizenship and wellbeing are hard to measure, which is not the same as being unimportant.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'An asymmetry worth noticing', text: 'The strongest empirical findings concern methods, where the traditional side has the better of the argument. The strongest questions about purpose belong to the progressive side. A debate conducted only on one of those terrains will always look one-sided.' },
      ],
    },
    {
      id: 'positions',
      title: 'Positions people actually hold',
      blocks: [
        {
          t: 'levels',
          caption: 'A rough spectrum. Most teachers sit between two and four and shift by topic and by class.',
          items: [
            { name: '1. Strict traditional', body: 'Knowledge-rich curriculum, explicit instruction throughout, strong behaviour systems, examination focus. Michaela is the best-known English example.' },
            { name: '2. Evidence-informed traditional', body: 'Explicit instruction and retrieval, but with discussion, practical work and projects used where they earn their place.' },
            { name: '3. Pragmatic middle', body: 'Method chosen by purpose and by how much the class already knows; the position most experienced teachers end up in.' },
            { name: '4. Evidence-informed progressive', body: 'Inquiry and projects as the organising frame, with explicit teaching of components inside them.' },
            { name: '5. Strict progressive', body: 'Child-led, emergent curriculum, minimal direction. Rare in state systems; found in some early years and alternative settings.' },
          ],
        },
        { t: 'quote', text: 'The question “are you traditional or progressive?” is less useful than “how much does this class already know, and what do I want them to be able to do without me?”', by: 'The reframe that ends most staffroom versions of the argument' },
      ],
    },
    {
      id: 'practice',
      title: 'Using the argument rather than having it',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Match method to prior knowledge: explicit when new, more open as it becomes secure.',
            'Be explicit about what you are teaching for — recall, fluency, transfer or interest — and choose accordingly.',
            'Keep the progressive questions alive: is this worth knowing, and does the student know why they are doing it?',
            'Argue about specific practices with evidence attached, rather than about labels.',
          ],
          dont: [
            'Treat “engaging” and “rigorous” as opposites.',
            'Import a whole identity because one practice worked.',
            'Assume behaviour policy and pedagogy must come as a package; they are separable choices.',
            'Dismiss a tradition because of its worst practitioners, which is how both sides argue.',
          ],
        },
      ],
    },
  ],
  sources: [
    'Dewey, J. (1938). Experience and Education — including his own criticism of progressive excess.',
    'Kirschner, P. A., Sweller, J. & Clark, R. E. (2006). Why minimal guidance during instruction does not work.',
    'Christodoulou, D. (2014). Seven Myths About Education.',
    'Alexander, R. (2010). Children, their World, their Education (the Cambridge Primary Review).',
  ],
  related: ['teaching/philosophies/overview', 'teaching/philosophies/progressivism', 'teaching/philosophies/essentialism', 'teaching/case-studies/knowledge-rich-curriculum'],
}

export default guide
