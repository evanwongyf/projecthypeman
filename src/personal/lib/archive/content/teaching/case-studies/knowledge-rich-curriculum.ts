import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Between about 2010 and 2020, English education underwent an unusual shift: a set of ideas from cognitive science and from E. D. Hirsch’s work on cultural literacy moved from the margins into the national curriculum, Ofsted’s inspection framework and thousands of schools’ schemes of work. The knowledge-rich turn is the clearest recent case of research-informed reform, and of its limits.',
  nutshell: [
    'The core claim: **comprehension and thinking depend on background knowledge**, so a curriculum must specify what is to be known, not only what is to be practised.',
    'Supporting evidence: **the baseball study**, knowledge effects on reading comprehension, and **cognitive load theory** on the role of long-term memory.',
    'Policy: the 2014 national curriculum, the growth of multi-academy trust curricula, and Ofsted’s 2019 framework putting **curriculum at the centre of inspection**.',
    'The strongest criticism is not that knowledge is unimportant but that **specification can become recitation**, and that whose knowledge is chosen is a political question.',
    'Where it has worked, it is because departments **sequenced content deliberately and taught vocabulary and retrieval properly** — not because they bought a knowledge organiser template.',
  ],
  sections: [
    {
      id: 'claim',
      title: 'The evidence behind the claim',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'The baseball study', body: 'Recht and Leslie (1988): poor readers who knew baseball outperformed good readers who did not, on a passage about baseball. Domain knowledge beat general reading skill.' },
            { title: 'Comprehension strategies plateau', body: 'Teaching reading strategies produces gains quickly and then stops; the remaining variance is knowledge and vocabulary.' },
            { title: 'Cognitive load theory', body: 'Working memory is limited; long-term memory is not. Expertise is the transfer of organised knowledge into long-term memory, which then frees working memory.' },
            { title: 'Transfer research', body: 'Critical thinking is largely domain specific: you cannot think critically about something you know nothing about.' },
            { title: 'Hirsch’s equity argument', body: 'Children from advantaged homes acquire the assumed background knowledge elsewhere. A curriculum that leaves it unspecified transmits inequality rather than addressing it.' },
            { title: 'The Matthew effect', body: 'Knowledge compounds: those who know more learn more from the same text, which widens gaps over years.' },
          ],
        },
        { t: 'quote', text: 'Reading is not a skill that can be applied to any text; it is an act of combining what is on the page with what is already in the head.', by: 'The claim in one sentence' },
      ],
    },
    {
      id: 'practice',
      title: 'What schools actually changed',
      blocks: [
        {
          t: 'table',
          head: ['Practice', 'Intent', 'Common failure'],
          rows: [
            ['Specifying content precisely in schemes of work', 'Everyone teaches the same core knowledge; gaps are visible', 'Lists so long they are covered rather than taught'],
            ['Knowledge organisers', 'A single page of the core facts, used for self-quizzing', 'Issued and never used; or used as a substitute for teaching'],
            ['Low-stakes retrieval quizzing', 'Make knowledge durable; identify gaps', 'Weekly quiz on last week only, which is not spacing'],
            ['Explicit vocabulary teaching', 'Access to academic language for all', 'Definitions copied, never used in writing or speech'],
            ['Sequencing across years', 'Later topics build on secured earlier ones', 'Reordering the same content without checking the prerequisites'],
            ['Reducing group work and projects', 'More time on instruction and practice', 'Over-correction: nothing left that requires extended independent thinking'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The implementation gap', text: 'The reform travelled as artefacts — organisers, do-nows, quizzes — faster than as understanding. A knowledge organiser with no retrieval routine attached is a photocopying cost. The schools that gained did the harder, invisible work of sequencing and of deciding what matters.' },
      ],
    },
    {
      id: 'criticism',
      title: 'The criticisms, taken seriously',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Whose knowledge?', body: 'Specifying a canon is a choice. The debate about decolonising curricula is a direct and legitimate response, and it is not answered by appeals to cognitive science.' },
            { title: 'Facts versus understanding', body: 'Critics argue that a focus on recall produces students who can list and not explain. Proponents reply that explanation requires the facts first. Both describe real classrooms.' },
            { title: 'Narrowing', body: 'Accountability pressure plus a specified core can squeeze out the arts, practical subjects and wider experience, especially for lower-attaining students.' },
            { title: 'Evidence at system level', body: 'England’s PIRLS reading improvement is cited by supporters, but the period also included phonics reform, accountability changes and demographic shifts. Attribution is not settled.' },
            { title: 'Behaviour and culture', body: 'The reform travelled alongside stricter behaviour regimes in many schools. The two are separable, and conflating them has confused the argument.' },
            { title: 'What both sides agree on', body: 'Vocabulary matters, sequencing matters, retrieval works, and curriculum is not a list of activities.' },
          ],
        },
      ],
    },
    {
      id: 'takeaways',
      title: 'What to take into a department',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Decide and write down the core knowledge for each unit — short enough to be taught and tested, not a syllabus transcription.',
            'Sequence it: what must be secure before this unit makes sense?',
            'Plan retrieval across weeks and terms, not only at the start of the next lesson.',
            'Teach the tier 2 and tier 3 vocabulary explicitly and require it in writing.',
            'Keep the extended, difficult tasks: knowledge is for using, and nothing in the research argues against hard thinking once the knowledge is there.',
            'Choose the content deliberately and be able to say why those things and not others.',
            'Check the implementation: are the artefacts actually changing lessons, or decorating them?',
          ],
        },
        { t: 'callout', tone: 'note', title: 'The fair verdict', text: 'The cognitive science behind the knowledge-rich turn is as solid as educational research gets. The curriculum choices it is used to justify are value judgements, and should be argued as such rather than presented as findings.' },
      ],
    },
  ],
  sources: [
    'Hirsch, E. D. (1987). Cultural Literacy; and (2016) Why Knowledge Matters.',
    'Recht, D. R. & Leslie, L. (1988). Effect of prior knowledge on good and poor readers’ memory of text. Journal of Educational Psychology.',
    'Willingham, D. T. (2009). Why Don’t Students Like School?',
    'Ofsted (2019). Education Inspection Framework and the curriculum research review series.',
  ],
  related: ['teaching/philosophies/essentialism', 'teaching/concepts/curriculum-models', 'teaching/taxonomies/vocabulary-tiers', 'teaching/techniques/learning-strategies/retrieval-practice'],
}

export default guide
