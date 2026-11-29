import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Neuroscience is the most misused evidence base in education. Almost nothing in a brain scan tells a teacher what to do on Thursday, and almost every popular classroom claim about the brain is either a distortion or an invention. But a few findings are solid, consistent with cognitive psychology, and worth knowing — mostly because they let you recognise the nonsense.',
  nutshell: [
    'The useful unit of analysis for teaching is **behaviour and cognition**, not neurons. Neuroscience constrains theories; it rarely prescribes practice.',
    'Solid: **plasticity is lifelong**, **sleep consolidates memory**, **spacing and retrieval have neural correlates**, **stress impairs learning**, **exercise and sleep matter**.',
    'Not solid: learning styles, left and right brained learners, Brain Gym, the ten per cent myth, critical periods for school subjects, hydration miracles.',
    'The **adolescent brain** finding that holds up: reward sensitivity and peer influence rise before self-regulation catches up.',
    'Rule of thumb: if a brain claim leads to a product, be suspicious; if it merely re-describes a known cognitive finding, it is probably real and not new.',
  ],
  sections: [
    {
      id: 'solid',
      title: 'What is reasonably well established',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Plasticity throughout life', body: 'Structural and functional change with learning is documented into adulthood — the London taxi driver hippocampus studies being the famous case. It supports the claim that ability is not fixed, but it does not make any particular programme effective.' },
            { title: 'Sleep and consolidation', body: 'Memory consolidation during sleep is robust, with slow-wave sleep implicated in declarative memory. Practical implications: sleep deprivation harms learning, and all-night cramming is a poor strategy. School start times are a live policy debate on this basis.' },
            { title: 'Stress and the prefrontal cortex', body: 'Acute and chronic stress impair working memory and executive function. This is the mechanism behind trauma-informed practice and behind exam anxiety.' },
            { title: 'Spacing and retrieval', body: 'Neuroimaging is consistent with the behavioural findings: repeated retrieval over time produces more durable representation than restudy. The teaching advice comes from the behavioural work.' },
            { title: 'Exercise', body: 'Moderate aerobic exercise is associated with better executive function and attention, with modest effect sizes. A reason not to cut PE, not a reason to run laps before a test.' },
            { title: 'Numerical and language systems', body: 'Specific neural systems for approximate number and for phonological processing are well evidenced, and dyscalculia and dyslexia have neural correlates — useful for understanding, not for diagnosis in school.' },
          ],
        },
      ],
    },
    {
      id: 'myths',
      title: 'The neuromyths, and what they get wrong',
      blocks: [
        {
          t: 'table',
          head: ['Claim', 'Why it is wrong', 'What is true underneath'],
          rows: [
            ['Visual, auditory and kinaesthetic learners', 'No evidence that matching instruction to a preferred style improves learning; many experiments find nothing', 'People differ in prior knowledge and interest; material has a best modality of its own'],
            ['Left-brained and right-brained people', 'Lateralisation is real for specific functions; personality types are not', 'Hemispheric specialisation exists for language and spatial tasks'],
            ['We use ten per cent of our brains', 'Invented; imaging shows widespread activity', 'Nothing'],
            ['Brain Gym exercises improve learning', 'No credible evidence; the physiological claims are fabricated', 'Movement breaks help attention a little'],
            ['Critical periods mean it is too late after age three', 'Sensitive periods exist for vision and first-language phonology, not for mathematics or history', 'Early years matter for other, well-documented reasons'],
            ['Drinking water makes the brain work better', 'Only relevant to actual dehydration', 'Severe dehydration impairs cognition'],
            ['Male and female brains need different teaching', 'Within-group variation dwarfs between-group differences; no basis for differentiated pedagogy', 'Socialisation and subject-choice effects are real and are not neural'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Why myths persist', text: 'Surveys of teachers in many countries find high belief in neuromyths — often higher among teachers who read more popular neuroscience. An explanation that mentions the brain feels more authoritative, which is exactly why the claim should be checked more carefully, not less.' },
      ],
    },
    {
      id: 'adolescent',
      title: 'The adolescent brain, carefully',
      blocks: [
        { t: 'p', text: 'The widely cited story — that the prefrontal cortex matures later than the limbic reward system, producing a window of high risk-taking and peer sensitivity — is broadly supported, with caveats about how much of the behaviour it explains and how much is social. What it does support is a set of unsurprising classroom implications.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Peer audience is powerful', body: 'Risk-taking rises sharply when peers are watching. This is why public confrontation escalates so reliably with teenagers.' },
            { title: 'Reward sensitivity is high', body: 'Immediate, salient rewards have more pull than distant consequences. Short feedback loops work better than warnings about examinations in two years.' },
            { title: 'Self-regulation is still developing', body: 'Expect it, teach it, scaffold it — and do not interpret its absence as a character judgement.' },
            { title: 'Sleep phase shifts later', body: 'Adolescent circadian rhythms shift later, which is the basis for the later-school-start research. Trials show modest gains in sleep duration and some academic measures.' },
            { title: 'Identity and status', body: 'Yeager’s work frames adolescent motivation around status and respect, and shows messages built on that framing outperform health or achievement framings.' },
            { title: 'What it does not justify', body: 'Lowering expectations, or treating teenagers as incapable of reasoning. The developmental story describes tendencies under arousal, not a general deficit.' },
          ],
        },
      ],
    },
    {
      id: 'using',
      title: 'Using neuroscience honestly in a school',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Ask what the claim predicts about behaviour, and whether that has been tested in a classroom.',
            'Check whether the recommendation would still be good advice without the brain language. Usually it would, or it would not be advice at all.',
            'Be wary of anything sold with a scan image, a proprietary programme and a training fee.',
            'Prefer cognitive psychology for teaching decisions; it operates at the level you actually control.',
            'Teaching students about plasticity and memory is worthwhile — not as motivation, but so they understand why spacing and retrieval work.',
            'Treat sleep, hunger and stress as real constraints on learning that schools can partly influence.',
          ],
        },
        { t: 'quote', text: 'Neuroscience can tell you that learning changes the brain. It cannot yet tell you how to teach fractions on Thursday.', by: 'The working boundary' },
      ],
    },
  ],
  sources: [
    'Howard-Jones, P. (2014). Neuroscience and education: myths and messages. Nature Reviews Neuroscience, 15.',
    'Dekker, S., Lee, N. C., Howard-Jones, P. & Jolles, J. (2012). Neuromyths in education: prevalence and predictors of misconceptions among teachers.',
    'Blakemore, S.-J. (2018). Inventing Ourselves: The Secret Life of the Teenage Brain.',
    'Education Endowment Foundation (2020). Cognitive science approaches in the classroom: a review of the evidence.',
  ],
  related: ['teaching/theories/myths', 'teaching/theories/cognitivism', 'teaching/classroom-management/trauma-informed', 'teaching/techniques/learning-strategies/spaced-practice'],
}

export default guide
