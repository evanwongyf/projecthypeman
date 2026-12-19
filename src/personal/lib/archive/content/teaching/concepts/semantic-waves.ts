import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Most teachers already know the two failure modes. One lesson never leaves the textbook: the right words, the right definitions, and nothing a pupil can hold on to. Another never leaves the story: a good lesson, warmly remembered, from which no transferable idea survives. Karl Maton\u2019s contribution is to plot both as lines on the same graph and give the shape between them a name. A **semantic wave** moves repeatedly down from the abstract to the concrete and back up again, and the claim of legitimation code theory is that this movement — specifically the climb back up, which is the half most teachers skip — is what makes knowledge cumulative instead of segmented.',
  nutshell: [
    'Two dimensions: **semantic gravity** (how context-bound a meaning is) and **semantic density** (how much meaning is packed into it).',
    'Plot their strength over a lesson and you get a **semantic profile**.',
    'A flat profile at the top is a lesson of abstractions. A flat profile at the bottom is a lesson of anecdotes. Both produce **segmented** knowledge.',
    'A **wave** — unpack, then *repack* — is the profile associated with cumulative knowledge-building.',
    'The **semantic range** (how far the line travels) matters as much as the number of turns.',
    'The practical finding from teacher-training work: teachers unpack readily and **repack rarely**. Repacking has to be planned.',
    'LCT grew directly out of Bernstein; it is the apparatus that reads the *message* where classification and framing read the structure.',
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
              title: 'Bernstein\u2019s unfinished problem',
              body: 'Bernstein could describe how knowledge is boundaried and transmitted — classification and framing — but had no systematic way of describing the knowledge itself. His late distinction between *hierarchical* and *horizontal* knowledge structures was a first attempt, and he died in 2000 with it unresolved.',
            },
            {
              title: '2000s — LCT is built',
              body: 'Maton, working in Sydney, develops legitimation code theory as a framework of several independent "dimensions", each describing a different organising principle of a practice. Specialisation (ER/SR) came first; **Semantics** — semantic gravity and semantic density — became the most widely used.',
            },
            {
              title: '2013 — "Making semantic waves"',
              body: 'Maton\u2019s paper in a special issue of *Linguistics and Education* (24(1), 8–22) sets out the argument: cumulative knowledge-building requires semantic waves, and much of what passes for good pedagogy produces semantic flatlines. The same issue carries Macnaught, Maton, Martin and Matruglio on the implications for teacher training, and Martin\u2019s work on the linguistic realisation of the same movements.',
            },
            {
              title: '2014 onwards — into classrooms',
              body: 'The framework spreads quickly in South Africa, Australia and the UK, principally through science and history teaching, academic literacy work in higher education, and vocational education, where the distance between a workshop task and a technical principle is the central problem.',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'What this page does not contain',
          text: 'The full texts of Maton (2013) and Macnaught et al. (2013) are behind paywalls, and the repository copies formerly hosted on the LCT site are gone — the site has been rebuilt and the old PDF paths return 404. This account rests on the published abstracts and on the descriptions in companion papers. **No numeric profile data is reproduced here, because none could be obtained.** The profiles in the diagram below are illustrative shapes, drawn to show the three cases Maton distinguishes, and are explicitly not data.',
        },
      ],
    },
    {
      id: 'the-two-dimensions',
      title: 'The two dimensions',
      blocks: [
        {
          t: 'terms',
          items: [
            { term: 'Semantic gravity (SG)', def: 'How far a meaning depends on its context. Stronger gravity (SG+) means more tied to a particular case; weaker gravity (SG−) means more decontextualised.' },
            { term: 'Semantic density (SD)', def: 'How much meaning is condensed into a word or practice. Stronger density (SD+) packs more in; weaker density (SD−) spreads it out.' },
            { term: 'Semantic profile', def: 'The path a lesson, a text or a unit traces through those two strengths over time, plotted as a line.' },
            { term: 'Semantic wave', def: 'A profile with recurrent movement up and down the range: unpacking and then repacking.' },
            { term: 'Semantic flatline', def: 'A profile that stays at one strength. High flatlines keep everything abstract; low flatlines keep everything concrete. Both produce segmented knowledge.' },
            { term: 'Semantic range', def: 'How far the profile travels between its highest and lowest points. A narrow range is a shallow wave, whatever the number of turns.' },
            { term: 'Translation device', def: 'The written table a study uses to say what counts as each strength in its own data. Without one, a profile is not reproducible.' },
          ],
        },
        {
          t: 'table',
          caption: 'Both dimensions are continua, and both are conventionally written with + for stronger and − for weaker.',
          head: ['', 'Stronger (+)', 'Weaker (−)'],
          rows: [
            ['Semantic gravity (SG)', 'Meaning is tied to its context. "This beaker got hot when I added the powder."', 'Meaning is decontextualised. "The reaction is exothermic."'],
            ['Semantic density (SD)', 'Much meaning condensed into one term. "Oxidation."', 'Meaning spread out. "The thing that happens when iron goes rusty in the rain."'],
          ],
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'They usually, but not always, move together',
          text: 'In most school talk, going concrete also means going wordy: gravity strengthens as density weakens. That is why a single line can usefully stand for both, and why most published profiles plot one combined axis. But they are independent in principle, and the cases where they come apart are interesting: a technical term used about one specific case (SG+ SD+) is the register of a skilled practitioner, and a vague generalisation (SG− SD−) is the register of waffle.',
        },
        { t: 'practice-lab', viz: 'semantic-profile' },
        {
          t: 'cards',
          cols: 3,
          items: [
            { title: 'High semantic flatline', body: 'The lesson stays abstract and condensed throughout: definitions, technical terms, textbook register. Pupils who already hold the concept follow it. Pupils who do not have nothing to attach it to.', tag: 'the lecture' },
            { title: 'Low semantic flatline', body: 'The lesson stays concrete throughout: stories, examples, the teacher\u2019s own anecdotes, the practical activity. Pupils enjoy it and can recount the examples. They cannot apply the idea to a case they have not met.', tag: 'the engaging lesson' },
            { title: 'Semantic wave', body: 'The concept is unpacked into a concrete case and then deliberately repacked into the technical term, more than once. Costs time, and the repacking is the half that gets skipped.', tag: 'the one that accumulates' },
          ],
        },
      ],
    },
    {
      id: 'mechanism',
      title: 'Why the climb back up is the point',
      blocks: [
        {
          t: 'steps',
          items: [
            {
              title: 'Unpacking makes the idea graspable',
              body: 'Taking "exothermic" down to a warm beaker lowers the cost of entry. Everyone can see a warm beaker. This is the move every teacher already makes, and it is the one that gets praised in observations.',
            },
            {
              title: 'But the concrete case is not the knowledge',
              body: 'The beaker is one instance. A pupil who holds only the instance has acquired a memory, not a principle. Asked about a different reaction, they have nothing to apply, because nothing was ever abstracted.',
            },
            {
              title: 'Repacking is what makes it portable',
              body: 'Returning the case to the technical term — explicitly, out loud, in the pupils\u2019 own words first and then in the subject\u2019s — is what converts an instance into something that can travel to the next instance. Maton\u2019s word for the result is *cumulative*: new knowledge builds on old. The alternative is *segmented*: each lesson a separate deposit.',
            },
            {
              title: 'And it has to happen more than once',
              body: 'One descent and one ascent is a single wave. The profiles associated with cumulative building in this literature show repeated movement, with the range — the vertical distance travelled — maintained rather than shrinking over the lesson.',
            },
          ],
        },
        {
          t: 'quote',
          text: 'Cumulative knowledge-building requires semantic waves in which knowledge is transformed between context-dependent and condensed meanings.',
          by: 'Maton (2013), "Making semantic waves", abstract',
        },
        {
          t: 'callout',
          tone: 'fact',
          title: 'The finding that changed how this gets taught',
          text: 'The teacher-training work reports an asymmetry: teachers unpack fluently and almost never repack. Unpacking is intuitive — it is what you do when a pupil looks blank. Repacking requires deciding in advance that the lesson will climb back, and saying so. If you do one thing with this framework, it is to write the repacking move into the plan as an explicit step with its own minutes.',
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'The coding is interpretive', body: 'Deciding that one utterance is SG+ and the next SG++ is a judgement. Published analyses use a translation device — a written table mapping the strengths onto what counts as each strength *in this study* — and inter-coder agreement is reported inconsistently. Two profiles from two studies are not straightforwardly comparable.', tag: 'measurement' },
            { title: 'The evidence is largely descriptive', body: 'The bulk of the literature is close analysis of transcripts, showing that waves can be found and described. Studies that manipulate waving and measure learning outcomes against a control are rare. The claim that waves *cause* cumulative learning is, as yet, considerably stronger than the comparative evidence for it.', tag: 'the main gap' },
            { title: 'It overlaps with things already known', body: 'A sceptic can translate much of it: unpack-and-repack is concrete-abstract alternation, is dual coding plus abstraction, is Bruner\u2019s enactive-iconic-symbolic path, is variation theory\u2019s contrast-then-generalise. Defenders answer that the framework\u2019s value is giving the whole shape a representation you can plan with and look at, which the older accounts do not.', tag: 'the redundancy charge' },
            { title: 'The vocabulary is heavy', body: 'LCT carries a large and unforgiving terminology — epistemic-semantic density, autonomy codes, insight, gaze — and papers often spend their first third on it. For a teacher the practical content is two dimensions and one shape; the rest is a research programme, and it is reasonable to take the former without the latter.', tag: 'the honest warning' },
          ],
        },
        {
          t: 'callout',
          tone: 'myth',
          title: '"Lower the gravity and you have dumbed it down"',
          text: 'Going concrete is not a concession. In this framework it is half of a required round trip, and the error is not making the descent but failing to make the climb. A lesson that never goes concrete is not rigorous; it is inaccessible, which is a different thing.',
        },
      ],
    },
    {
      id: 'practice',
      title: 'Planning a wave',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Name the top of the wave', body: 'Write the technical formulation you want pupils holding at the end, in the subject\u2019s own words. This is the ceiling of the lesson and the thing you will return to.' },
            { title: '2. Choose the descent', body: 'Pick the concrete case. One is usually enough per wave; two unrelated cases make the climb harder, not easier.' },
            { title: '3. Mark the turn explicitly', body: 'Say it out loud: "so what we just did there, in the language of the subject, is —". The signalling is not padding; in the transcript studies it is where repacking either happens or does not.' },
            { title: '4. Make pupils do the climb', body: 'The repacking should come out of their mouths before yours. "Say that back to me using the word we started with" is the whole technique.' },
            { title: '5. Wave again', body: 'A second descent to a different case, with the same climb, is what distinguishes a wave profile from a single dip. Plan the minutes for it or it will not happen.' },
            { title: '6. Check the range', body: 'Across the lesson, is the line still travelling as far at the end as at the start, or has it flattened near the bottom? A flattening range is the common failure of the second half of a practical lesson.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Write the repacking sentence into the plan, verbatim, before you teach.',
            'Make the pupil produce the abstraction; accept their wording first, then upgrade it.',
            'Use the technical term *about the concrete case* — the SG+ SD+ cell is where expertise actually lives.',
            'Treat the end-of-lesson summary as a repacking move with a job, not a ritual.',
          ],
          dont: [
            'Leave the lesson at the bottom because the activity went well. A good activity is the descent, not the lesson.',
            'Stack three analogies without returning to the concept between them.',
            'Assume pupils made the climb silently. They did not; ask.',
            'Introduce the technical term, define it, and call that the top of a wave. Nothing has been unpacked yet.',
          ],
        },
        {
          t: 'example',
          title: 'One wave, three subjects',
          lines: [
            { label: 'Science', text: 'Top: "exothermic". Down: the beaker that got warm. Up: "so the reaction released energy to its surroundings — the word for that is exothermic." Second wave: the cold pack that got cold, and the pupils supply "endothermic" by contrast.' },
            { label: 'History', text: 'Top: "legitimacy". Down: one pamphlet from 1789 and who was allowed to print it. Up: "what this pamphlet is arguing about is who has the right to rule — the historian\u2019s word is legitimacy." Second wave: a second source from a different decade, same climb.' },
            { label: 'Mathematics', text: 'Top: "the gradient is the rate of change". Down: a specific pair of points, the arithmetic done out loud. Up: "what we just computed, for any two points, is the gradient." Second wave: a context where the rate is not constant, and the term is placed under strain deliberately.' },
          ],
        },
        {
          t: 'checklist',
          items: [
            'Can I state the top of the wave in one sentence?',
            'Is there a concrete case, and does it belong to the concept rather than merely illustrate it?',
            'Is the turn signalled in words I have written down?',
            'Do the pupils speak the repacking before I do?',
            'Is there a second wave, with minutes allocated?',
            'Does the plenary climb, or does it just recap the activity?',
          ],
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/concepts/classification-and-framing', note: 'the Bernsteinian apparatus LCT grew out of' },
            { path: 'teaching/theories/variation-theory', note: 'the other systematic account of how examples build concepts' },
            { path: 'teaching/techniques/learning-strategies/concrete-examples', note: 'the descent, on its own terms' },
            { path: 'teaching/techniques/instruction/analogies', note: 'a descent that is especially prone to never climbing back' },
            { path: 'teaching/theories/threshold-concepts', note: 'what happens at the top of the wave when the idea is a troublesome one' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Maton, K. (2013). Making semantic waves: a key to cumulative knowledge-building. Linguistics and Education, 24(1), 8–22. Abstract read; full text paywalled.',
    'Macnaught, L., Maton, K., Martin, J. R., & Matruglio, E. (2013). Jointly constructing semantic waves: implications for teacher training. Linguistics and Education, 24(1), 50–63. Abstract read; full text paywalled.',
    'Maton, K. (2014). Knowledge and Knowers: Towards a Realist Sociology of Education. Routledge.',
    'Bernstein, B. (2000). Pedagogy, Symbolic Control and Identity (rev. edn). Rowman & Littlefield.',
    'Martin, J. R. (2013). Embedded literacy: knowledge as meaning. Linguistics and Education, 24(1), 23–37.',
  ],
  related: [
    'teaching/concepts/classification-and-framing',
    'teaching/theories/variation-theory',
    'teaching/theories/threshold-concepts',
    'teaching/techniques/learning-strategies/concrete-examples',
    'teaching/techniques/instruction/analogies',
  ],
}

export default guide
