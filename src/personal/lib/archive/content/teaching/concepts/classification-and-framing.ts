import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Two questions will tell you most of what there is to know about how a school works. First: how strongly insulated are its subjects from each other and from everyday knowledge? Second: inside a lesson, who controls what is said, in what order, at what pace, and by what standard? Basil Bernstein called the first **classification** and the second **framing**, and he argued that between them they carry the power relations of a society into the daily grain of a classroom. The pair is a diagnostic instrument, not a recommendation: strong and weak are descriptions, not grades.',
  nutshell: [
    '**Classification** = the strength of the boundaries *between* categories — subjects, teachers, school and home. Strong (C+) means well-insulated; weak (C−) means blurred.',
    '**Framing** = who controls the *transmission* — selection, sequence, pace and evaluative criteria. Strong (F+) means the teacher does; weak (F−) means the pupil has visible control.',
    'Bernstein\u2019s slogan: *classification refers to what, framing is concerned with how*.',
    'Strong classification + strong framing = a **collection code**. Weak classification + weak framing = an **integrated code**.',
    'The two vary **independently**. Four combinations, all of which exist, and the interesting classrooms are usually the off-diagonal ones.',
    'Weak framing hides the criteria. Bernstein\u2019s key equity claim: **invisible pedagogy advantages the pupils who already know the rules**.',
    'Classification and framing are *relative* judgements between settings, not absolute scores. They are a way of comparing two classrooms, not of rating one.',
  ],
  sections: [
    {
      id: 'history',
      title: 'Where it came from',
      blocks: [
        {
          t: 'steps',
          items: [
            {
              title: '1958–1965 — the codes of speech',
              body: 'Bernstein, teaching at a further-education college in the East End of London, notices systematic differences in how pupils from different class backgrounds use language — later theorised as *restricted* and *elaborated* codes. The work is immediately and permanently controversial, read by many as deficit theory, which Bernstein spent the rest of his life denying.',
            },
            {
              title: '1971 — "On the classification and framing of educational knowledge"',
              body: 'In *Knowledge and Control* (ed. Michael F. D. Young), Bernstein moves from speech to curriculum. The essay introduces classification and framing, the collection and integrated codes, and the claim that "how a society selects, classifies, distributes, transmits and evaluates the educational knowledge it considers to be public reflects both the distribution of power and the principles of social control."',
            },
            {
              title: '1975–1990 — visible and invisible pedagogy',
              body: 'The apparatus is extended. A **visible** pedagogy has strong classification and strong framing: the rules of the game are explicit. An **invisible** pedagogy weakens both: the pupil appears to be freely exploring, while the criteria operate silently. Bernstein argues the invisible kind is a middle-class pedagogy, legible to pupils whose homes already run on it.',
            },
            {
              title: '2000 — Pedagogy, Symbolic Control and Identity',
              body: 'The final statement, which adds the pedagogic device, recontextualisation, and the distinction between vertical and horizontal discourse. This is the version most current research cites, and the source of the definition of classification quoted below.',
            },
          ],
        },
        {
          t: 'quote',
          text: 'Thus, in the case of strong classification, we have strong insulation between the categories and each category has a unique identity, its unique voice, its own specialized rules of internal relations. In the case of weak classification, we have less specialized discourses, less specialized identities, less specialized voices. But classifications, strong or weak, always carry power relations.',
          by: 'Bernstein, Pedagogy, Symbolic Control and Identity (2000), p. 21',
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'A note on sources',
          text: 'The original 1971 essay is not freely available online — the long-standing Bath University copy now redirects to the university homepage. The definitions on this page are taken from Bernstein (2000) and from the 2015 classroom study discussed below, both read in full. No figures are quoted from texts that could not be obtained.',
        },
      ],
    },
    {
      id: 'the-two-axes',
      title: 'The two axes, precisely',
      blocks: [
        { t: 'practice-lab', viz: 'bernstein-grid' },
        {
          t: 'terms',
          items: [
            { term: 'Classification (C)', def: 'The strength of the insulation between categories. Between subjects: can a history lesson use mathematics? Between school and home: does everyday knowledge count in here? Between teachers: do they plan together or alone? Strong classification means each category has its own voice and its own internal rules.' },
            { term: 'Framing (F)', def: 'The locus of control over the transmission. Bernstein identifies four dimensions: **selection** of what is communicated, **sequencing** of what comes first, **pacing** of how fast, and the **evaluative criteria** by which it is judged. Framing can be strong on one and weak on another — and usually is.' },
            { term: 'Internal and external values', def: 'Each can be read inside the school (Ci, Fi) and at its boundary with the outside (Ce, Fe). A school may insulate subjects strongly from each other and weakly from the world of work, or the reverse.' },
            { term: 'Code', def: 'The regulative principle that selects and integrates meanings, their realisations, and the contexts that evoke them. A collection code and an integrated code are the two ideal types that the four cells of the grid collapse into.' },
            { term: 'Recognition and realisation rules', def: 'To do well, a pupil must recognise what kind of situation this is, and then produce the legitimate text for it. Weak framing makes the second rule hard to acquire, because the criteria are never said out loud.' },
          ],
        },
        {
          t: 'quote',
          text: 'Classification refers to what, and framing is concerned with how meanings are to be put together, the forms by which they are to be made public and the nature of the social relationship that go with it.',
          by: 'Bernstein, as quoted in Diehl, Lindgren & Leffler (2015), p. 27',
        },
        {
          t: 'table',
          caption: 'The four dimensions of framing, with what each looks like at either end in an ordinary lesson.',
          head: ['Dimension', 'Strong framing (F+)', 'Weak framing (F−)'],
          rows: [
            ['Selection', 'The teacher decides what is studied; the syllabus is given.', 'Pupils choose topics, questions or texts.'],
            ['Sequencing', 'A fixed order, often with an explicit prerequisite chain.', 'Pupils work in the order their project requires.'],
            ['Pacing', 'The class moves together; the deadline is the teacher\u2019s.', 'Pupils set their own rate; the slow are not visibly behind.'],
            ['Evaluative criteria', 'The standard is stated, modelled and used in front of the class.', 'The standard is held by the teacher and inferred by the pupil.'],
          ],
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'The move most worth making',
          text: 'Of the four, **evaluative criteria** is the one the research keeps coming back to. A lesson can weaken selection, sequencing and pacing — give the pupils genuine control over the work — and still keep the criteria strong and explicit. That combination is the one most consistently associated with better outcomes for disadvantaged pupils in the Bernsteinian literature. The criteria are the part of framing that costs nothing to make visible.',
        },
      ],
    },
    {
      id: 'case-study',
      title: 'A case study: two Swedish upper-secondary schools',
      lead: 'Diehl, Lindgren & Leffler (2015), Universal Journal of Educational Research 3(8), read in full for this page.',
      blocks: [
        {
          t: 'table',
          caption: 'Design: non-participant classroom observation coded against Bernstein\u2019s dimensions.',
          head: ['', 'School 1', 'School 2', 'Total'],
          rows: [
            ['Lessons observed', '21', '31', '52'],
            ['Subjects', 'social science, science, mathematics', 'social science, science, mathematics', '—'],
            ['Classification', 'strong', 'strong', 'collection code in both'],
            ['Framing', 'weaker', 'stronger on all four dimensions (p < 0.05)', '—'],
          ],
        },
        {
          t: 'list',
          items: [
            'Classification was strong in both schools: teachers planned and taught their own lessons, and related to one another through their subjects rather than as teachers.',
            'Framing was stronger at school 2 on **all four** dimensions, significantly so.',
            'Both schools therefore ran on a collection code — the difference was one of degree inside it.',
            'Within each school, framing varied more by **individual teacher** than by subject. In social science it alternated between strong and weak depending on who was in the room.',
            'Weak framing produced what the authors call "time-consuming uncertainty and confusion" — and also forced pupils to solve problems themselves.',
            'A whole-school theme week temporarily weakened classification without changing everyday practice afterwards.',
          ],
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'The finding that matters most for school leaders', body: 'Framing varied more by teacher than by subject. The code a pupil experiences is not a property of the curriculum or even of the school — it is a property of whoever is teaching them this period. A policy that changes the curriculum and not the teaching changes the classification and leaves the framing alone.', tag: 'the real unit' },
            { title: 'What the theme week shows', body: 'A single cross-curricular week weakens classification visibly and then everything snaps back. Boundaries are maintained by timetable, staffroom geography and subject identity, not by what is on the wall this week. Cross-curricular initiatives that do not touch those structures are, in Bernstein\u2019s terms, cosmetic.', tag: 'why integration fails' },
            { title: 'The honest cost of weak framing', body: 'The study does not romanticise it. Weak framing was confusing and slow. It also produced independent problem-solving. Both are true, and the trade is the thing to decide deliberately rather than drift into.', tag: 'no free lunch' },
            { title: 'Why this is a case study and not a test', body: 'Fifty-two observations in two schools. It shows the apparatus can be operationalised and used to discriminate between settings. It does not establish that either code produces better learning, and it does not claim to.', tag: 'scope' },
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and defences',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'The deficit reading', body: 'Bernstein\u2019s earlier work on restricted and elaborated codes was widely read as saying working-class speech was impoverished, and the association has never fully left the later work. Bernstein rejected the reading repeatedly, insisting the codes described *orientations to meaning* produced by the division of labour, not capacities. Harold Rosen\u2019s *Language and Class* (1972) is the sharpest attack; Hasan\u2019s later sociolinguistic work the most careful defence.', tag: 'the famous one' },
            { title: 'It is hard to measure', body: 'Classification and framing are relational and comparative. Researchers have built graded instruments — typically four-point C1–C4 and F1–F4 scales with written descriptors — but the scale is local to the study. Two papers using "strong framing" are not necessarily describing the same room.', tag: 'methodological' },
            { title: 'It describes rather than explains', body: 'A persistent objection: once you have coded a classroom as C+F−, what have you learned that you did not see? Bernstein\u2019s answer is the pedagogic device — the rules that convert knowledge into pedagogic communication — but that apparatus is considerably more abstract than the two axes, and most empirical work stops at the axes.', tag: 'the "so what"' },
            { title: 'Compared with Bourdieu', body: 'Both explain reproduction, and they are often used together, but they do not fit neatly. Bourdieu works with capital, habitus and field, and locates inequality in dispositions carried into the school; Bernstein insists the school has its own internal grammar that does work of its own. Bernstein thought Bourdieu had no theory of the message itself.', tag: 'the comparison' },
          ],
        },
        {
          t: 'callout',
          tone: 'myth',
          title: '"Strong is traditional and bad; weak is progressive and good"',
          text: 'This is the misuse the framework exists to prevent. Bernstein\u2019s most-cited equity claim runs the other way: weakening framing without making the criteria explicit produces an **invisible pedagogy** that rewards the pupils whose homes already taught them the rules. Strong framing on evaluative criteria is, on this argument, a precondition of fairness. Neither pole is the progressive one.',
        },
      ],
    },
    {
      id: 'practice',
      title: 'Using it on your own teaching',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Classification between subjects: could a pupil tell from the work alone which subject this is? Should they be able to?',
            'Classification with the everyday: is a pupil\u2019s own experience admissible evidence in here, and when is it not?',
            'Classification between teachers: do you plan with anyone, or is the door the boundary?',
            'Framing — selection: who chose what is on the board today?',
            'Framing — sequencing: could a pupil work in a different order without it being wrong?',
            'Framing — pacing: who decides when we move on, and what happens to the pupil who has not finished?',
            'Framing — criteria: could a pupil state, in their own words, what a good answer looks like? Ask three of them.',
            'Variation: does the answer to any of these change when a colleague teaches the same class?',
          ],
        },
        {
          t: 'levels',
          items: [
            { name: 'C+ F+  —  the collection code', body: 'Insulated subjects, teacher-controlled transmission. Explicit, efficient, and legible to everyone. The default of most secondary schooling, and the easy case for a pupil who needs to know where they stand.', verbs: ['specify', 'sequence', 'model', 'test'] },
            { name: 'C+ F−  —  strong subject, pupil-led work', body: 'The subject boundary holds, but pupils choose, sequence and pace. Extended projects inside a discipline. The place where invisible pedagogy most often appears — and the place where making criteria explicit matters most.', verbs: ['investigate', 'choose', 'negotiate'] },
            { name: 'C− F+  —  integrated content, tight transmission', body: 'Cross-curricular or thematic content delivered under firm teacher control. Often the most workable compromise: integration without the confusion the Swedish study recorded.', verbs: ['connect', 'synthesise', 'direct'] },
            { name: 'C− F−  —  the integrated code', body: 'Blurred boundaries, pupil-led everything. Early-years practice, some project schools, Reggio-influenced settings. Demands the most expert teaching, because the criteria have to be conveyed without ever being announced.', verbs: ['explore', 'wonder', 'make'] },
          ],
        },
        {
          t: 'example',
          title: 'One lesson, coded',
          lines: [
            { label: 'The lesson', text: 'Year 9 geography. Pupils choose a local area, gather their own data, and present a case for or against a planning application.' },
            { label: 'Classification', text: 'Weak externally — the pupils\u2019 own neighbourhoods and their families\u2019 opinions are admissible. Strong internally — it is unmistakably geography, and a pupil who wrote a poem would be off-task.' },
            { label: 'Framing', text: 'Weak on selection (own area), weak on sequencing (own route through the data), weak on pacing (three weeks, own schedule).' },
            { label: 'The decision', text: 'Keep the criteria strong. Publish the rubric on day one, model a worked case against it, and have pupils mark an anonymous exemplar before they start. That is C−/F− on three dimensions and F+ on the fourth — and it is the combination that stops the task rewarding only the pupils who already knew the game.' },
          ],
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/concepts/semantic-waves', note: 'Maton\u2019s legitimation code theory, which grew directly out of this work' },
            { path: 'teaching/concepts/hidden-curriculum', note: 'what gets taught by the structure rather than the syllabus' },
            { path: 'teaching/concepts/curriculum-models', note: 'where collection and integrated codes sit among curriculum designs' },
            { path: 'teaching/philosophies/critical-pedagogy', note: 'the tradition Bernstein is read alongside and often against' },
            { path: 'teaching/equity/primary-and-secondary-effects', note: 'the other main sociological account of class differences in attainment' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Bernstein, B. (1971). On the classification and framing of educational knowledge. In M. F. D. Young (ed.), Knowledge and Control. Collier-Macmillan.',
    'Bernstein, B. (1975). Class, Codes and Control, Volume 3. Routledge & Kegan Paul.',
    'Bernstein, B. (2000). Pedagogy, Symbolic Control and Identity: Theory, Research, Critique (rev. edn). Rowman & Littlefield. Quotation from p. 21.',
    'Diehl, M., Lindgren, J., & Leffler, E. (2015). The impact of classification and framing in entrepreneurial education: field observations in two lower secondary schools. Universal Journal of Educational Research, 3(8), 489–501. Read in full for this page.',
    'Rosen, H. (1972). Language and Class: A Critical Look at the Theories of Basil Bernstein. Falling Wall Press.',
    'Hasan, R. (2002). Ways of meaning, ways of learning: code as an explanatory concept. British Journal of Sociology of Education, 23(4), 537–548.',
  ],
  related: [
    'teaching/concepts/semantic-waves',
    'teaching/concepts/hidden-curriculum',
    'teaching/concepts/curriculum-models',
    'teaching/concepts/streaming-and-tracking',
    'teaching/equity/primary-and-secondary-effects',
    'teaching/philosophies/critical-pedagogy',
  ],
}

export default guide
