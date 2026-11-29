import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Shanghai, Singapore, Hong Kong, Japan, Korea, Taiwan and Vietnam dominate international assessments, and Vietnam does it at a fraction of their income per head. The usual explanations — culture, tiger parents, rote learning — are mostly wrong or incomplete. What the systems share is more specific and more transferable than that, and what they struggle with is also instructive.',
  nutshell: [
    'Shared features: **a coherent, demanding curriculum**, **strong subject-specialist teacher training**, **the belief that effort rather than innate ability produces achievement**, and **time**.',
    'Shanghai teachers teach **fewer lessons** and spend far more time on **collaborative planning and observation** than their Western counterparts.',
    '**Vietnam** outperforms much richer countries, which rules out income as the explanation and points to curriculum, teacher accountability and instruction time.',
    'The costs are real: **private tuition, long hours, exam pressure and documented mental health strain**.',
    'Several of these systems are now trying to reduce pressure — Singapore’s assessment reforms, China’s 2021 tuition crackdown — with mixed results.',
  ],
  sections: [
    {
      id: 'myths',
      title: 'Clearing away the wrong explanations',
      blocks: [
        {
          t: 'table',
          head: ['Common claim', 'Problem with it'],
          rows: [
            ['It is Confucian culture', 'Too broad to act on, and it fails to explain variation between and within these systems, or the gains made by reforming countries like Poland and Estonia'],
            ['It is rote learning', 'Classroom studies, including the TIMSS video work, show Shanghai and Japanese mathematics lessons to be heavy on discussion, variation and conceptual connection'],
            ['It is selective testing of elites', 'PISA samples are checked for coverage; Vietnam’s result is achieved with lower enrolment at 15, which is a real caveat, but Shanghai’s and Singapore’s are not explained this way'],
            ['It is tuition', 'Tuition is pervasive and does contribute, but Japanese and Vietnamese results do not track tuition spending closely, and tuition exists in low-performing systems too'],
            ['They sacrifice creativity', 'Hard to measure; these systems do show lower reported student wellbeing and higher anxiety, which is a better-evidenced criticism'],
          ],
        },
        { t: 'callout', tone: 'note', title: 'The useful question', text: 'Not “why are they better” but “what do teachers in these systems spend their time doing”. That reframing leads to the features that can actually be copied.' },
      ],
    },
    {
      id: 'features',
      title: 'What the systems actually share',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Teaching time versus planning time', body: 'Shanghai and Japanese teachers typically teach far fewer lessons per week than English or American teachers and spend the difference on lesson preparation, observation and research groups. The time is structural, not voluntary.' },
            { title: 'Subject-specialist primary teachers', body: 'Primary mathematics in Shanghai is commonly taught by a mathematics specialist. Deep subject and pedagogical content knowledge at primary level is unusual elsewhere.' },
            { title: 'Coherent curriculum', body: 'Fewer topics, taught to mastery, with careful sequencing. The contrast with “a mile wide and an inch deep” in the US is a long-standing finding.' },
            { title: 'Effort attribution', body: 'Attainment publicly treated as a product of work, not talent, with consequences for how failure is interpreted by students and parents.' },
            { title: 'Teacher collaboration', body: 'Teaching research groups, lesson study, open lessons. Practice is public and improvable rather than private.' },
            { title: 'Time on task', body: 'Longer school years, more instruction hours in core subjects, and in several systems substantial additional study outside school.' },
          ],
        },
      ],
    },
    {
      id: 'vietnam',
      title: 'The Vietnam puzzle',
      blocks: [
        { t: 'p', text: 'Vietnam’s PISA results have repeatedly placed it near or above OECD averages in mathematics and science despite GDP per capita far below participating OECD countries. Research using household survey data finds Vietnamese students learn substantially more per year of schooling than students in comparable countries, with the advantage appearing early.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'What researchers point to', body: 'A focused curriculum, high expectations of all students, teacher accountability and professional norms, substantial parental investment and strong instruction time in core subjects.' },
            { title: 'The caveat', body: 'Enrolment at age 15 is lower than in OECD countries, so PISA samples a more selected group; studies that adjust for this find the advantage reduced but still present.' },
            { title: 'Why it matters', body: 'It separates money from outcomes. Vietnam suggests that curriculum coherence and teaching quality can substitute for a great deal of resource.' },
            { title: 'What does not transfer', body: 'Household and social expectations around schooling, which are part of the explanation and are not a policy lever.' },
          ],
        },
      ],
    },
    {
      id: 'costs',
      title: 'The costs, and the reforms aimed at them',
      blocks: [
        {
          t: 'table',
          head: ['Pressure', 'Response'],
          rows: [
            ['Private tuition and the shadow sector', 'China’s 2021 “double reduction” policy banned for-profit tutoring in core subjects — with substantial displacement into informal and underground provision'],
            ['Examination stress', 'Singapore removed mid-year examinations for several year groups and changed PSLE scoring to wider bands to reduce fine-grained differentiation'],
            ['Narrow outcomes', 'Singapore’s Teach Less Learn More and 21st-century competencies frameworks; Japan’s yutori reforms (later partly reversed)'],
            ['Student wellbeing', 'Korea’s restrictions on late-night hagwon operation; mental health provision expansion across the region'],
            ['Equity', 'Singapore’s move from streaming to full subject-based banding; targeted funding for lower-income students'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'What travels and what does not', text: 'Curriculum coherence, specialist primary teaching, protected planning time and public, collaborative practice can be adopted anywhere, and several countries have tried with partial success. Household expectations, the status of teaching and a tolerance for examination pressure cannot be legislated — and the last of these is one most systems would not want.' },
      ],
    },
  ],
  sources: [
    'Jerrim, J. & Vignoles, A. (2016). The link between East Asian mastery teaching methods and English children’s mathematics skills. Economics of Education Review.',
    'OECD (2011). Strong Performers and Successful Reformers in Education: Lessons from PISA.',
    'Dang, H.-A., Glewwe, P., Lee, J. & Vu, K. (2023). What explains Vietnam’s exceptional performance in education?',
    'Stigler, J. W. & Hiebert, J. (1999). The Teaching Gap.',
  ],
  related: ['teaching/case-studies/singapore-system', 'teaching/case-studies/shadow-education', 'teaching/case-studies/lesson-study-japan', 'teaching/philosophies/confucian-and-east-asian'],
}

export default guide
