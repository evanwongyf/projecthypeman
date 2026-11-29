import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Meyer and Land noticed that in every discipline a few ideas act as gateways: until a student gets through, nothing downstream makes sense, and once through, they cannot easily remember not understanding. Opportunity cost in economics, the limit in calculus, the heart as a pump rather than a source of blood, signification in literary theory. These are threshold concepts, and they need to be taught differently from ordinary content.',
  nutshell: [
    'A threshold concept is **transformative, irreversible, integrative, often bounded and frequently troublesome**.',
    'Before the threshold, students occupy **liminal space**: mimicking the language without the understanding, and often anxious.',
    'Teaching here needs **tolerance of a long middle**, repeated passes and talk, not faster coverage.',
    '**Troublesome knowledge** may be counter-intuitive, alien, tacit, inert or conceptually difficult — each kind needs different help.',
    'Curriculum use: identify the few thresholds, spend disproportionate time there, and stop pretending coverage equals progress.',
  ],
  sections: [
    {
      id: 'features',
      title: 'The five features',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Transformative', body: 'It changes how the student sees the subject, and sometimes themselves. An economist cannot stop seeing trade-offs.' },
            { title: 'Irreversible', body: 'Hard to unlearn — which is why experts are poor at predicting what novices find difficult. This is the curse of knowledge in a specific form.' },
            { title: 'Integrative', body: 'It reveals the hidden relatedness of things previously learned as separate items.' },
            { title: 'Bounded', body: 'It marks the border of a discipline’s way of thinking: it is where this subject stops and another begins.' },
            { title: 'Troublesome', body: 'Usually counter-intuitive or in tension with everyday experience, so it is resisted rather than simply missed.' },
            { title: 'Reconstitutive', body: 'It shifts the learner’s identity: students begin to speak and argue as members of the discipline.' },
          ],
        },
      ],
    },
    {
      id: 'liminal',
      title: 'Liminality: the long middle',
      blocks: [
        { t: 'p', text: 'Between first meeting a threshold concept and holding it, students sit in a liminal state: they can produce the words, their answers oscillate between the new idea and the old one, and they often feel that everyone else has understood. This stage is normal, it takes weeks or months rather than a lesson, and the usual school response — more coverage, faster — makes it worse.' },
        {
          t: 'levels',
          caption: 'What it looks like, and what helps at each stage.',
          items: [
            { name: 'Pre-liminal', body: 'The student does not yet see that there is anything to understand. Help: provoke the question; show a case the everyday view cannot explain.' },
            { name: 'Liminal, mimicry', body: 'Correct vocabulary, hollow use. Help: ask for explanation in their own words, and for application to an unfamiliar case.' },
            { name: 'Liminal, oscillation', body: 'Right in one context, reverting in another. Help: contrast the two contexts explicitly; make the reversion visible and discussable.' },
            { name: 'Post-liminal', body: 'Uses the idea as a lens without prompting. Help: ask them to teach it, and to name what they used to think.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Say that the middle exists', text: 'Telling a class “this one takes weeks and you will feel stupid in the middle of it; that is the normal route” removes a great deal of the anxiety that makes students withdraw at exactly the wrong moment.' },
      ],
    },
    {
      id: 'thresholds',
      title: 'Candidate thresholds by subject',
      blocks: [
        {
          t: 'table',
          head: ['Subject', 'Threshold', 'What it unlocks'],
          rows: [
            ['Economics', 'Opportunity cost', 'All of choice, markets and policy trade-offs'],
            ['Mathematics', 'Limit and infinity', 'Calculus, convergence, real analysis'],
            ['Mathematics', 'Variable as a general number', 'Algebra as reasoning rather than letter arithmetic'],
            ['Biology', 'Natural selection as differential survival of existing variation', 'Evolution without purpose or need'],
            ['Physics', 'Force as interaction, not a property of a moving object', 'Newtonian mechanics'],
            ['Chemistry', 'The mole and amount of substance', 'Stoichiometry and quantitative chemistry'],
            ['History', 'Historical significance as constructed, not given', 'Interpretation, historiography, source work'],
            ['Statistics', 'Sampling distribution', 'Inference, p-values, confidence intervals'],
            ['Computing', 'Recursion and abstraction', 'Data structures, algorithms, decomposition'],
            ['Literature', 'A text as made, with choices', 'Criticism rather than retelling'],
          ],
        },
      ],
    },
    {
      id: 'teaching',
      title: 'Teaching across a threshold',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Identify the few', body: 'Ask the department: what do students get wrong in year three because of something they never got in year one? Expect two or three per subject per phase, not twenty.' },
            { title: '2. Plan recursion, not coverage', body: 'Return to the concept in several contexts across the year, each time asking for it in different words.' },
            { title: '3. Make the old idea explicit', body: 'Name the intuitive belief being displaced. Unspoken beliefs cannot be examined.' },
            { title: '4. Use talk', body: 'Liminality is best moved through by arguing. Structured discussion, peer explanation and writing to explain beat more exposition.' },
            { title: '5. Assess understanding, not vocabulary', body: 'Ask for application to an unfamiliar case, or for the student to spot the concept at work in a new text.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Relationship to conceptual change', text: 'Conceptual change explains the mechanism of replacing one model with another. Threshold concepts add the curriculum consequence: some of these replacements are load-bearing, take far longer than a scheme of work allows, and deserve the time taken from somewhere else.' },
      ],
    },
  ],
  sources: [
    'Meyer, J. H. F. & Land, R. (2003). Threshold concepts and troublesome knowledge. ETL Project occasional report 4.',
    'Meyer, J. H. F. & Land, R. (eds.) (2006). Overcoming Barriers to Student Understanding. Routledge.',
    'Perkins, D. (1999). The many faces of constructivism. Educational Leadership, 57(3).',
    'Cousin, G. (2006). An introduction to threshold concepts. Planet, 17.',
  ],
  related: ['teaching/theories/conceptual-change', 'teaching/concepts/curriculum-models', 'teaching/theories/meaningful-learning', 'teaching/taxonomies/solo'],
}

export default guide
