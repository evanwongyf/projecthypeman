import type { Guide } from '../../guide'

const guide: Guide = {
  intro:
    'The teaching shelf has well over a hundred guides. You do not need them all at once. Pick the path below that fits what you are doing now, and read in order; each path takes an hour or two in total.',
  nutshell: [
    'Every guide stands alone, so you can also dip in anywhere.',
    'Guides you mark as read show a tick here, so you can see your progress through a path.',
    'Use the search box on any shelf to find a specific topic quickly.',
  ],
  sections: [
    {
      id: 'new-teacher',
      title: 'New to teaching',
      lead: 'The ten guides that will help most in your first year.',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/guides/classroom/first-lessons', note: 'Routines and relationships in the first weeks.' },
            { path: 'teaching/guides/classroom/management', note: 'Prevention first, and calm, least-intrusive responses.' },
            { path: 'teaching/techniques/instruction/rosenshine', note: 'Ten principles that describe an effective lesson.' },
            { path: 'teaching/theories/cognitive-load', note: 'Why small steps and clear slides matter.' },
            { path: 'teaching/guides/planning/lesson-plan', note: 'A lesson structure and a fill-in template.' },
            { path: 'teaching/techniques/questioning/questioning', note: 'Get every learner thinking, not just the keen ones.' },
            { path: 'teaching/techniques/questioning/checking-understanding', note: 'Find out what they really understood.' },
            { path: 'teaching/techniques/learning-strategies/retrieval-practice', note: 'The easiest high-impact habit to build into lessons.' },
            { path: 'teaching/assessment/feedback', note: 'Feedback that moves learning forward.' },
            { path: 'teaching/guides/classroom/relationships', note: 'Warm and demanding at the same time.' },
          ],
        },
      ],
    },
    {
      id: 'new-shelves',
      title: 'Singapore, management, philosophies and case studies',
      lead: 'Newer shelves for going deeper.',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/singapore/overview', note: 'MOE law, protocols and tools for bullying, defiance, smoking and conflict.' },
            { path: 'teaching/singapore/escalation-ladder', note: 'From a quiet word to formal action.' },
            { path: 'teaching/classroom-management/foundations', note: 'Models of behaviour management.' },
            { path: 'teaching/philosophies/progressivism', note: 'One of twelve philosophies of education.' },
            { path: 'teaching/case-studies/finland', note: 'Ten real systems and experiments, with the evidence.' },
          ],
        },
      ],
    },
    {
      id: 'behaviour-path',
      title: 'Getting behaviour right',
      lead: 'In order: prevent, respond, repair, and then the harder cases.',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/classroom-management/routines-and-procedures', note: 'The twenty routines that run a class.' },
            { path: 'teaching/classroom-management/proactive-strategies', note: 'The habits that stop most problems arising.' },
            { path: 'teaching/classroom-management/scripts-bank', note: 'What to say, word for word, when it does happen.' },
            { path: 'teaching/classroom-management/escalation-and-consequences', note: 'A graded response and a good consequence.' },
            { path: 'teaching/classroom-management/de-escalation', note: 'The seven phases of an escalating incident.' },
            { path: 'teaching/classroom-management/restorative-practices', note: 'Repair that keeps the boundary.' },
            { path: 'teaching/classroom-management/sen-aware-behaviour', note: 'Can’t or won’t, and the adjustments that prevent incidents.' },
            { path: 'teaching/classroom-management/self-audit', note: 'When a class is not working, find the part that slipped.' },
          ],
        },
      ],
    },
    {
      id: 'cognitive-science-path',
      title: 'The cognitive science a teacher can use',
      lead: 'The findings that change planning, in the order they build.',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/theories/cognitive-load', note: 'Working memory as the bottleneck.' },
            { path: 'teaching/theories/expertise', note: 'Why your clearest explanation can still fail.' },
            { path: 'teaching/theories/desirable-difficulties', note: 'Performance is not learning.' },
            { path: 'teaching/theories/multimedia-learning', note: 'Twelve tested principles for words and pictures.' },
            { path: 'teaching/theories/conceptual-change', note: 'Why intuitive theories survive teaching.' },
            { path: 'teaching/theories/transfer-of-learning', note: 'Making knowledge travel.' },
            { path: 'teaching/theories/neuroscience-of-learning', note: 'What holds up, and what is a neuromyth.' },
          ],
        },
      ],
    },
    {
      id: 'motivation-path',
      title: 'When students have stopped trying',
      lead: 'Four guides that explain most of what looks like laziness.',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/theories/attribution-theory', note: 'The explanation a student gives decides what they do next.' },
            { path: 'teaching/theories/learned-helplessness', note: 'What repeated uncontrollable failure does.' },
            { path: 'teaching/theories/self-efficacy', note: 'Engineering the successes that rebuild belief.' },
            { path: 'teaching/theories/interest-development', note: 'From a momentary trigger to a durable interest.' },
          ],
        },
      ],
    },
    {
      id: 'evidence-path',
      title: 'Reading the evidence like a sceptic',
      lead: 'Five cases that teach how educational claims rise, spread and shrink.',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/case-studies/growth-mindset-replication', note: 'A large early effect becomes a small replicated one.' },
            { path: 'teaching/case-studies/project-follow-through', note: 'A clear result that was ignored for decades.' },
            { path: 'teaching/case-studies/reading-wars', note: 'Fifty years between the evidence and the practice.' },
            { path: 'teaching/case-studies/one-laptop-per-child', note: 'Technology as the intervention rather than the tool.' },
            { path: 'teaching/case-studies/ai-tutors', note: 'The two-sigma claim, and what tutoring systems really do.' },
          ],
        },
      ],
    },
    {
      id: 'ed-psych-path',
      title: 'Educational psychology, in order',
      lead: 'The constructs that explain most classroom behaviour, built up from the machinery.',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/theories/memory', note: 'Encoding, storage and retrieval, and how each fails separately.' },
            { path: 'teaching/theories/executive-function', note: 'What looks like disorganisation, and how to externalise it.' },
            { path: 'teaching/theories/intelligence', note: 'What ability tests measure, and the only uses that help.' },
            { path: 'teaching/theories/emotion-and-learning', note: 'Control-value theory, anxiety and four kinds of boredom.' },
            { path: 'teaching/theories/self-concept', note: 'Why the class a student is in changes what they believe about themselves.' },
            { path: 'teaching/theories/dual-process', note: 'Why knowing a rule does not mean using it.' },
          ],
        },
      ],
    },
    {
      id: 'methodologies-path',
      title: 'Named methodologies, compared',
      lead: 'What each model actually prescribes, and what to borrow without adopting the whole thing.',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/methodologies/direct-instruction', note: 'The most evidenced curriculum programme, and the least adopted.' },
            { path: 'teaching/techniques/methodologies/mastery-approach', note: 'Coherence, variation and depth instead of acceleration.' },
            { path: 'teaching/techniques/methodologies/problem-based-learning', note: 'The medical model, and what happens when schools import it.' },
            { path: 'teaching/techniques/methodologies/reciprocal-teaching', note: 'Four strategies, and the handover that is the real intervention.' },
            { path: 'teaching/techniques/methodologies/kagan-structures', note: 'Why “discuss in your groups” is not an instruction.' },
            { path: 'teaching/techniques/methodologies/critique-and-redrafting', note: 'Models, critique and drafts until the work is genuinely good.' },
          ],
        },
      ],
    },
    {
      id: 'ideologies-path',
      title: 'Arguments about what school is for',
      lead: 'The ideological disputes underneath most staffroom disagreements.',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/philosophies/traditional-progressive', note: 'Four separate arguments disguised as one.' },
            { path: 'teaching/philosophies/capability-approach', note: 'Education as real freedom, against human capital theory.' },
            { path: 'teaching/philosophies/deschooling', note: 'Illich on what the institution teaches regardless of the curriculum.' },
            { path: 'teaching/philosophies/neoliberalism', note: 'League tables, inspection and what measurement does to behaviour.' },
            { path: 'teaching/philosophies/decolonising', note: 'On what grounds was this content selected?' },
          ],
        },
      ],
    },
    {
      id: 'leading-path',
      title: 'If you are leading something',
      lead: 'The four things that decide whether an initiative changes anything.',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/concepts/implementation', note: 'Why good ideas fail: explore, prepare, deliver, sustain.' },
            { path: 'teaching/concepts/professional-learning', note: 'Why most CPD changes nothing, and what does.' },
            { path: 'teaching/concepts/reading-research', note: 'Reading an effect size without being pushed around by it.' },
            { path: 'teaching/concepts/accountability', note: 'What each measure measures, and what it distorts.' },
            { path: 'teaching/concepts/school-effectiveness', note: 'How much difference a school makes, honestly.' },
          ],
        },
      ],
    },
    {
      id: 'how-learning-works',
      title: 'How learning works',
      lead: 'The science behind the techniques.',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/theories/cognitivism' },
            { path: 'teaching/theories/cognitive-load' },
            { path: 'teaching/theories/constructivism' },
            { path: 'teaching/theories/social-constructivism' },
            { path: 'teaching/theories/motivation' },
            { path: 'teaching/theories/myths', note: 'What not to believe, and why.' },
          ],
        },
      ],
    },
    {
      id: 'inclusion',
      title: 'Special education and inclusion',
      lead: 'Foundations first, then the most common needs.',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/special-education/foundations/inclusion' },
            { path: 'teaching/special-education/foundations/accommodations' },
            { path: 'teaching/differentiation/udl' },
            { path: 'teaching/special-education/foundations/tiered-support' },
            { path: 'teaching/special-education/foundations/plans' },
            { path: 'teaching/special-education/needs/dyslexia' },
            { path: 'teaching/special-education/needs/adhd' },
            { path: 'teaching/special-education/needs/autism' },
            { path: 'teaching/special-education/strategies/behaviour-support' },
          ],
        },
      ],
    },
    {
      id: 'every-learner',
      title: 'Every learner: support in depth',
      lead: 'For learners who are behind, from many backgrounds and languages, or with special educational needs.',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/inclusive-practice/why-learners-fall-behind' },
            { path: 'teaching/inclusive-practice/catch-up-evidence' },
            { path: 'teaching/inclusive-practice/teaching-low-attainers' },
            { path: 'teaching/inclusive-practice/diagnosing-gaps' },
            { path: 'teaching/inclusive-practice/diverse-backgrounds' },
            { path: 'teaching/inclusive-practice/multilingual-learners' },
            { path: 'teaching/inclusive-practice/send-graduated-approach' },
            { path: 'teaching/inclusive-practice/adaptive-teaching-toolkit' },
            { path: 'teaching/inclusive-practice/inclusion-scenarios' },
          ],
        },
      ],
    },
    {
      id: 'mixed-classes',
      title: 'Teaching a mixed class',
      lead: 'Differentiation that keeps expectations high.',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/differentiation/foundations' },
            { path: 'teaching/differentiation/pre-assessment' },
            { path: 'teaching/differentiation/scaffolding' },
            { path: 'teaching/differentiation/tiered' },
            { path: 'teaching/differentiation/language-learners' },
            { path: 'teaching/differentiation/advanced' },
            { path: 'teaching/differentiation/in-practice', note: 'A full lesson planned for a real mix of learners.' },
          ],
        },
      ],
    },
    {
      id: 'planning',
      title: 'Planning and assessment',
      lead: 'From goals to evidence to lessons.',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/guides/planning/backward-design' },
            { path: 'teaching/assessment/objectives' },
            { path: 'teaching/taxonomies/blooms', note: 'Includes an interactive objective builder.' },
            { path: 'teaching/assessment/alignment' },
            { path: 'teaching/assessment/formative-summative' },
            { path: 'teaching/assessment/rubrics' },
            { path: 'teaching/guides/planning/blooms-in-practice' },
          ],
        },
      ],
    },
    {
      id: 'tutors',
      title: 'Tutors and one-to-one',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/guides/contexts/tutoring' },
            { path: 'teaching/differentiation/scaffolding' },
            { path: 'teaching/techniques/instruction/worked-examples' },
            { path: 'teaching/techniques/learning-strategies/feynman' },
            { path: 'teaching/techniques/learning-strategies/metacognition' },
          ],
        },
      ],
    },
    {
      id: 'trainers',
      title: 'Trainers and adult educators',
      blocks: [
        {
          t: 'links',
          items: [
            { path: 'teaching/guides/contexts/adults' },
            { path: 'teaching/theories/experiential' },
            { path: 'teaching/taxonomies/dreyfus' },
            { path: 'teaching/taxonomies/kirkpatrick' },
            { path: 'teaching/guides/contexts/online' },
          ],
        },
      ],
    },
  ],
  related: ['teaching/glossary'],
}

export default guide
