import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Ivan Illich’s Deschooling Society (1971) made an argument that still has no comfortable answer: that compulsory schooling does not merely fail to educate some children but actively teaches everyone to confuse process with substance — attendance with learning, certification with competence, and treatment with care. It is the sharpest critique of the institution a teacher can read.',
  nutshell: [
    'The **hidden curriculum of institutions**: school teaches that learning is the result of teaching, that value is measured by credentials, and that service institutions produce the goods they promise.',
    'Illich distinguishes **schooling** from **learning**, and argues institutionalising the second destroys it.',
    'His alternative: **learning webs** — reference services, skill exchanges, peer matching and independent educators — which read remarkably like the internet, and show why the internet did not do it.',
    'Related critiques: **Freire** (banking education), **Goodman**, **Reimer**, **Holt** (unschooling), and the **credentialism** literature in economics.',
    'What survives for a working teacher: a permanent test to apply to any school practice — **is this for learning, or for the institution?**',
  ],
  sections: [
    {
      id: 'argument',
      title: 'The argument',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Schools monopolise the idea of learning', body: 'Once education is defined as what schools provide, learning outside them becomes invisible and unvalued, including most of what anyone actually knows.' },
            { title: '2. The hidden curriculum teaches dependence', body: 'Students learn that knowledge is delivered by authorised professionals in graded quantities, and that their own curiosity does not count unless certified.' },
            { title: '3. Credentials become the product', body: 'The qualification, not the competence, is what the system produces and what the labour market buys. Illich called this the ritual of consumption.' },
            { title: '4. Escalation', body: 'Because the credential is positional, more schooling is always needed, and the poor are permanently behind in a race defined by those ahead.' },
            { title: '5. The alternative', body: 'Dismantle the monopoly: fund access to tools, texts, skilled people and peers directly, and let people assemble their own learning.' },
          ],
        },
        { t: 'quote', text: 'The pupil is thereby schooled to confuse teaching with learning, grade advancement with education, a diploma with competence, and fluency with the ability to say something new.', by: 'Ivan Illich, Deschooling Society (1971)' },
      ],
    },
    {
      id: 'webs',
      title: 'Learning webs, and the internet that was not it',
      blocks: [
        {
          t: 'table',
          head: ['Illich’s proposal', 'What exists now', 'Why it did not deschool anything'],
          rows: [
            ['Reference services to educational objects', 'Open courseware, libraries, YouTube, Wikipedia', 'Access turned out not to be the binding constraint; structure, motivation and feedback were'],
            ['Skill exchanges', 'Freelance platforms, tutoring marketplaces', 'Monetised and credential-filtered; most matching is by qualification'],
            ['Peer matching', 'Forums, Discord, study groups', 'Works, and mostly for people already educated enough to use it'],
            ['Reference to educators at large', 'MOOCs, creators, coaches', 'Became a credential market of its own'],
          ],
        },
        { t: 'callout', tone: 'note', title: 'What this tells us', text: 'Illich’s diagnosis of what schools do to the idea of learning is stronger than his prediction about what would replace them. When the tools arrived, participation sorted by exactly the inequalities he hoped to dissolve — which is also the finding of the MOOC and One Laptop Per Child literatures.' },
      ],
    },
    {
      id: 'relatives',
      title: 'The family of critiques',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Freire: the banking model', body: 'Education as depositing information into passive receptacles, versus problem-posing education in dialogue. Freire wanted to transform schooling rather than abolish it.' },
            { title: 'John Holt: unschooling', body: 'From How Children Fail to a practical movement of home-based, child-led learning. The most concrete institutional legacy of this tradition.' },
            { title: 'Bowles and Gintis: correspondence', body: 'Schooling reproduces the social relations of the workplace — punctuality, hierarchy, extrinsic reward — which is a structural version of the hidden curriculum claim.' },
            { title: 'Credentialism (Collins, Caplan)', body: 'Economists arguing much of education’s wage return is signalling rather than skill. Caplan’s Case Against Education is the strongest recent version.' },
            { title: 'Foucault: discipline', body: 'The school as a machine of observation, classification and normalisation — timetables, registers, examinations, ranked desks.' },
            { title: 'What defenders answer', body: 'Mass literacy, protection of children, common knowledge, social mixing and the plain fact that self-directed learning at scale advantages the already advantaged.' },
          ],
        },
      ],
    },
    {
      id: 'use',
      title: 'What a teacher can do with it',
      blocks: [
        { t: 'p', text: 'Nobody is going to deschool a Tuesday. The value of this tradition in practice is as a diagnostic: it names the practices that exist for the institution and are defended as being for children.' },
        {
          t: 'checklist',
          items: [
            'Ask of any routine: does this help someone learn, or does it help the school run? Both are legitimate; confusing them is not.',
            'Notice when the credential has replaced the competence: teaching to the mark scheme rather than the subject.',
            'Make at least some learning visible that is not assessed, so students see that knowledge exists outside the grade.',
            'Give students real responsibility for something, so agency is practised rather than described.',
            'Be honest with students about what an examination measures and what it does not.',
            'Watch the hidden curriculum of your own room: what does the seating, the talking time and the display teach about who knows things?',
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The limit of the critique', text: 'Illich’s alternative assumes a rich informal environment around every child. Where that is absent — which is precisely where school matters most — removing the institution removes the only structured access to knowledge a child has. The critique is strongest as a description of what schooling costs, and weakest as a programme.' },
      ],
    },
  ],
  sources: [
    'Illich, I. (1971). Deschooling Society. Harper & Row.',
    'Holt, J. (1964). How Children Fail; and (1981) Teach Your Own.',
    'Bowles, S. & Gintis, H. (1976). Schooling in Capitalist America.',
    'Caplan, B. (2018). The Case Against Education. Princeton University Press.',
  ],
  related: ['teaching/philosophies/critical-pedagogy', 'teaching/philosophies/free-and-democratic-schools', 'teaching/concepts/hidden-curriculum', 'teaching/case-studies/summerhill'],
}

export default guide
