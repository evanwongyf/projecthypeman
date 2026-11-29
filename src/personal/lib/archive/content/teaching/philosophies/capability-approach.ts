import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Amartya Sen and Martha Nussbaum asked what development is for, and answered: not income, not utility, but the real freedom people have to be and do things they have reason to value. Applied to education, the capability approach offers a way of stating the purpose of school that is neither narrowly economic nor vaguely humanist, and it has become the main philosophical alternative to human capital theory.',
  nutshell: [
    '**Functionings** are beings and doings a person achieves; **capabilities** are the real freedoms to achieve them.',
    'Education is both a **capability in itself** and a **multiplier** of other capabilities — health, voice, work, relationships.',
    'Against **human capital theory**: education is not only an investment that pays a wage return; treating it that way misprices most of what schools do.',
    '**Conversion factors** explain why equal provision is not equal opportunity: the same resource yields different freedom for different people.',
    'Nussbaum’s **ten central capabilities** give a concrete list; Sen deliberately refused to write one, and the disagreement is instructive.',
  ],
  sections: [
    {
      id: 'core',
      title: 'The core distinction',
      blocks: [
        {
          t: 'terms',
          items: [
            { term: 'Resource', def: 'What is provided: a school place, a laptop, a textbook, a teacher.' },
            { term: 'Conversion factor', def: 'What turns a resource into real freedom: health, language, transport, safety at home, a quiet place to work, a disability-accessible building, whether the curriculum includes you.' },
            { term: 'Capability', def: 'The genuine opportunity to achieve something: to read, to reason, to take part in public argument, to choose a path.' },
            { term: 'Functioning', def: 'The achievement itself: actually reading, actually taking part.' },
            { term: 'Agency', def: 'Being the author of your own choices, which is why a capability can be declined and still matter.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Why the distinction earns its keep', text: 'Two students with the same place at the same school do not have the same opportunity if one is hungry, one cannot see the board, one is caring for a parent, and one cannot read the textbook. The capability approach makes that difference the central question rather than an excuse.' },
      ],
    },
    {
      id: 'versus',
      title: 'Against human capital theory',
      blocks: [
        {
          t: 'table',
          head: ['', 'Human capital theory', 'Capability approach'],
          rows: [
            ['What education is', 'An investment that raises productivity and earnings', 'An expansion of what a person is free to be and do'],
            ['How it is measured', 'Years of schooling, test scores, wage returns', 'Capabilities achieved and the freedoms available'],
            ['Why teach literature', 'Weak justification; no clear wage return', 'Imagination, perspective, participation — valuable in themselves'],
            ['Who benefits', 'The individual and the economy', 'The person, and others through their participation'],
            ['Policy consequence', 'Expand provision that maximises measured return', 'Attend to conversion factors and to the distribution of real freedom'],
            ['Risk', 'Narrowing the curriculum to what is measurable and marketable', 'Vagueness; difficulty in measurement and in deciding whose list of capabilities counts'],
          ],
        },
        { t: 'quote', text: 'The expansion of freedom is viewed as both the primary end and the principal means of development.', by: 'Amartya Sen, Development as Freedom (1999)' },
      ],
    },
    {
      id: 'nussbaum',
      title: 'Nussbaum’s list, and the argument about it',
      blocks: [
        { t: 'p', text: 'Nussbaum sets out ten central capabilities she argues every government must secure to a threshold: life; bodily health; bodily integrity; senses, imagination and thought; emotions; practical reason; affiliation; other species; play; and control over one’s environment. Sen declined to specify any such list, arguing that the selection must be made democratically in each context. The disagreement is the live question in the field: a list is actionable and potentially paternalistic; no list is respectful and hard to use.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Senses, imagination and thought', body: 'Nussbaum ties this explicitly to education: being able to use the senses and reason in a “truly human” way requires literacy, mathematics and training in the arts and sciences.' },
            { title: 'Practical reason', body: 'Forming a conception of the good and planning one’s life. A direct argument for teaching students to deliberate rather than only to comply.' },
            { title: 'Affiliation', body: 'Living with and towards others, with the social bases of self-respect. Bullying, humiliation and exclusion are capability failures, not just welfare issues.' },
            { title: 'Play', body: 'Explicitly on the list. A rebuke to systems that remove it in the name of achievement.' },
            { title: 'Control over one’s environment', body: 'Political participation and material control; an argument for civic education with teeth.' },
            { title: 'Education as fertile', body: 'Wolff and De-Shalit’s term: education creates other capabilities, which is why its denial is a “corrosive disadvantage”.' },
          ],
        },
      ],
    },
    {
      id: 'classroom',
      title: 'What it changes in practice',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Ask what this student is actually free to do, not only what is provided to them.',
            'Audit conversion factors: language, health, caring duties, transport, materials at home, physical access, representation in the curriculum.',
            'Defend subjects that have no wage return on the grounds they deserve, rather than inventing employability arguments for poetry.',
            'Treat participation and voice as outcomes, not as rewards for good behaviour.',
            'Judge a policy by its effect on the least advantaged student’s real options, which is close to a Rawlsian test.',
            'Allow for agency: a capability someone chooses not to exercise is not a failure, but it must genuinely have been available.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'Where it is used', text: 'The approach underpins the UN Human Development Index and a large body of education and development research — Walker and Unterhalter in education specifically — and it is a common frame in debates about curriculum breadth, inclusive education and the purposes of assessment.' },
      ],
    },
  ],
  sources: [
    'Sen, A. (1999). Development as Freedom. Oxford University Press.',
    'Nussbaum, M. (2011). Creating Capabilities. Harvard University Press.',
    'Walker, M. & Unterhalter, E. (eds.) (2007). Amartya Sen’s Capability Approach and Social Justice in Education.',
    'Wolff, J. & De-Shalit, A. (2007). Disadvantage. Oxford University Press.',
  ],
  related: ['teaching/concepts/equity-and-meritocracy', 'teaching/philosophies/overview', 'teaching/equity/structural-equity', 'teaching/philosophies/critical-pedagogy'],
}

export default guide
