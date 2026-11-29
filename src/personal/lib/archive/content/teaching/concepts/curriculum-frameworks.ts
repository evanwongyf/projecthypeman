import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'A curriculum framework is a set of answers to the same handful of questions: what must be taught, who decides, how tightly it is specified, how it is assessed, and what counts as an educated eighteen-year-old. Comparing the major frameworks side by side shows how differently those questions can be answered, and makes the assumptions in your own system visible.',
  nutshell: [
    'The main axes: **specification tightness**, **breadth versus specialisation**, **who assesses**, and **what the framework says education is for**.',
    '**National curricula** (England, Singapore, Finland) differ enormously in prescription: Finland’s is a framework, England’s a content list, Singapore’s a syllabus with aligned textbooks.',
    '**IB** programmes specify a learner profile, concepts and inquiry structures more than content, with internal assessment moderated externally.',
    '**Cambridge International** and similar exam-board curricula specify content and assess it externally, and travel well across systems because of it.',
    'No framework is neutral: each encodes a view of knowledge, of the teacher’s role and of what young people are for.',
  ],
  sections: [
    {
      id: 'compare',
      title: 'Four frameworks, compared',
      blocks: [
        {
          t: 'table',
          head: ['', 'England NC', 'Singapore', 'IB Diploma', 'Cambridge International'],
          rows: [
            ['Specification', 'Detailed content by subject and key stage', 'Detailed syllabus with aligned textbooks and MOE resources', 'Aims, concepts, core; content outlined by subject guide', 'Detailed subject content per syllabus'],
            ['Breadth at 16–18', 'Narrow: typically three A levels', 'Narrow to moderate: H1/H2 subjects plus Project Work and General Paper', 'Deliberately broad: six subject groups plus core', 'Narrow: chosen A levels'],
            ['Core requirements', 'None post-16', 'General Paper, Project Work, Mother Tongue', 'Theory of Knowledge, Extended Essay, Creativity Activity Service', 'None'],
            ['Assessment', 'External examinations, terminal', 'External examinations, with coursework in some subjects', 'Mix of external examinations and internally assessed, externally moderated work', 'External examinations, some coursework'],
            ['Teacher autonomy', 'High over pedagogy, low over content', 'Moderate; strong central materials', 'High over pedagogy, structured by concepts and criteria', 'Moderate; driven by syllabus and papers'],
            ['Implicit purpose', 'Shared national knowledge; accountability', 'Human capital, social cohesion, meritocratic sorting', 'International mindedness, inquiry, the whole person', 'Portable qualification; subject mastery'],
          ],
        },
        { t: 'callout', tone: 'note', title: 'Breadth is the clearest difference', text: 'The English post-16 system is among the narrowest in the developed world, and the IB among the broadest. That single design choice shapes university admissions, subject status, teacher supply and what a seventeen-year-old is allowed to stop learning.' },
      ],
    },
    {
      id: 'axes',
      title: 'The design decisions underneath',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'How tightly to specify', body: 'Tight specification supports equity between schools and constrains teacher judgement. Loose specification empowers strong departments and lets weak ones drift. Finland is at one end, Singapore at the other, and both work.' },
            { title: 'Content or competence', body: 'Specify knowledge, or specify capabilities and let schools choose the content. Competence-based curricula are popular in policy and have struggled in implementation where assessment stayed content based.' },
            { title: 'Spiral or linear', body: 'Return to ideas at increasing depth, or teach each topic once in sequence. Most national curricula are a compromise, often an unexamined one.' },
            { title: 'Who assesses', body: 'External examinations are comparable and narrow; teacher assessment is broad and hard to moderate. The IB’s answer — internal assessment, externally moderated — is the most common middle path.' },
            { title: 'Statutory breadth', body: 'Whether the arts, physical education, religious education and a second language are protected in law determines whether they survive accountability pressure.' },
            { title: 'Where values live', body: 'Every framework carries them: Singapore’s Desired Outcomes of Education, the IB learner profile, England’s fundamental British values. Making them explicit is better than pretending they are absent.' },
          ],
        },
      ],
    },
    {
      id: 'using',
      title: 'Reading your own framework critically',
      blocks: [
        {
          t: 'checklist',
          items: [
            'What does it specify, and what does it leave to the school? Know where your actual freedom is.',
            'What is assessed, and what therefore gets taught? The gap between stated aims and assessed content is where good intentions die.',
            'Is the sequence coherent, or is it a list? Many documents specify content without specifying order or prerequisites.',
            'Which parts are statutory and which are guidance? Schools routinely treat guidance as law and law as optional.',
            'What is missing, and is the omission deliberate?',
            'Where does the framework’s view of knowledge differ from your department’s? That disagreement is worth naming rather than quietly resolving.',
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The documents are not the curriculum', text: 'The enacted curriculum is what happens in lessons; the assessed curriculum is what is tested; the experienced curriculum is what students actually take away. A framework controls the first only weakly, and the distance between the four is where most curriculum problems live.' },
      ],
    },
  ],
  sources: [
    'Department for Education (England) (2014). The National Curriculum in England.',
    'Ministry of Education Singapore. Desired Outcomes of Education and subject syllabuses.',
    'International Baccalaureate. Diploma Programme: From Principles into Practice.',
    'Finnish National Agency for Education (2014). National Core Curriculum for Basic Education.',
  ],
  related: ['teaching/concepts/curriculum-models', 'teaching/case-studies/singapore-system', 'teaching/concepts/twenty-first-century-competencies', 'teaching/techniques/methodologies/concept-based-inquiry'],
}

export default guide
