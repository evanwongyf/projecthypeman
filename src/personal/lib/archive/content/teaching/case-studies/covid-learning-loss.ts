import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'School closures during the COVID-19 pandemic produced the largest natural experiment in the history of education: most of the world’s children stopped attending school at roughly the same time, for varying lengths, with varying substitutes. The results are now measured well enough to say what happened, how unequal it was, and which recovery efforts worked.',
  nutshell: [
    'Average learning loss was around **one third to one half of a school year’s progress** in the first year of disruption, with wide variation.',
    'Loss was **strongly unequal**: larger for disadvantaged students, in maths than reading, and in countries with longer closures and weaker remote provision.',
    'Recovery has been **partial and slow**; several systems still show attainment below pre-pandemic trends years later.',
    'The best-evidenced recovery lever is **small-group tutoring**; the least effective are generic catch-up funds with no delivery model.',
    'Secondary effects — **attendance, mental health and engagement** — have in many systems outlasted the attainment effects.',
  ],
  sections: [
    {
      id: 'size',
      title: 'How much was lost',
      blocks: [
        {
          t: 'bars',
          title: 'Estimated learning deficit, first phase of the pandemic',
          unit: 'standard deviations',
          items: [
            { label: 'Global average (Betthäuser meta-analysis)', value: 0.14, lo: 0.1, hi: 0.19, note: 'Roughly 35 per cent of a school year' },
            { label: 'Maths (typically larger than reading)', value: 0.19, lo: 0.13, hi: 0.25 },
            { label: 'Reading', value: 0.09, lo: 0.05, hi: 0.14 },
            { label: 'Low socio-economic status students', value: 0.22, lo: 0.15, hi: 0.3, note: 'Gap widened within and between countries' },
            { label: 'Netherlands, eight-week closure', value: 0.08, lo: 0.05, hi: 0.11, note: 'Equivalent to roughly the whole closure period lost' },
          ],
          caption: 'Indicative figures from meta-analyses and national studies. Estimates vary with measure, country and timing.',
        },
        { t: 'callout', tone: 'note', title: 'Why maths lost more than reading', text: 'Reading is practised incidentally at home; mathematics is not, and it depends on sequential prerequisites. Children with books and conversation at home continued to make reading progress; almost no one makes incidental progress in algebra.' },
      ],
    },
    {
      id: 'unequal',
      title: 'The inequality of it',
      blocks: [
        {
          t: 'table',
          head: ['Factor', 'Effect on loss'],
          rows: [
            ['Length of closure', 'Strong: countries with short closures (for example parts of Scandinavia) lost least'],
            ['Device and connectivity access', 'Strong, and the main early mechanism'],
            ['Home space and adult availability', 'Strong: remote learning transferred teaching to families unequally'],
            ['Age', 'Youngest children lost most in foundational skills; exam cohorts faced assessment disruption'],
            ['Prior attainment', 'Lower-attaining students lost more and recovered more slowly'],
            ['School sector and resource', 'Schools able to run live teaching from the start fared better'],
            ['Special educational needs', 'Among the largest losses, with therapy and support often suspended entirely'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The attendance aftershock', text: 'In England, the US and elsewhere, persistent absence roughly doubled after the pandemic and has fallen only slowly. Several analysts argue the broken social contract around attendance is now a bigger problem than the original attainment deficit, and it is far less responsive to catch-up funding.' },
      ],
    },
    {
      id: 'recovery',
      title: 'What recovery evidence shows',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Small-group tutoring', body: 'The best evidenced: effects of roughly 0.2 to 0.4 standard deviations when delivered by trained tutors, in small groups, three times a week, linked to the class curriculum. Weaker when delivered online by untrained volunteers.' },
            { title: 'Extended time', body: 'Summer schools and extra hours help modestly, and depend heavily on attendance by the students who need them most — which is the group least likely to attend.' },
            { title: 'Whole-class quality teaching', body: 'Unglamorous and the largest lever in aggregate: more students are reached by improving ordinary lessons than by any targeted programme.' },
            { title: 'Hardware and platforms', body: 'Necessary during closure, insufficient afterwards. Device distribution without teaching change produced little.' },
            { title: 'Mental health support', body: 'Demand rose sharply; provision did not keep pace. Engagement problems limit the effect of any academic intervention.' },
            { title: 'Funding without a model', body: 'Catch-up funds given to schools without a specified delivery model show the weakest and most variable effects.' },
          ],
        },
        { t: 'p', text: 'England’s National Tutoring Programme is the most studied national response: evaluations found tutoring itself effective where delivered well, but substantial variation in quality across delivery routes, difficulty reaching the most disadvantaged pupils, and falling participation as subsidy was withdrawn. The design lesson is that an intervention with good evidence can still fail at scale on delivery.' },
      ],
    },
    {
      id: 'lessons',
      title: 'What to take from it',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Prerequisite gaps are specific, not general: diagnose which topics are missing rather than reteaching whole years.',
            'Protect the interventions with the best evidence when funding tightens, rather than spreading money thinly.',
            'Attendance is the precondition for everything else; treat it as a first-order priority with its own strategy.',
            'Remote learning is a weak substitute and a reasonable supplement; live teaching beat asynchronous materials consistently.',
            'Younger children and students with SEN need the largest share of recovery resource.',
            'Measure with the same instruments over time, or you will not be able to tell recovery from a change in the test.',
          ],
        },
        { t: 'quote', text: 'The pandemic did not create educational inequality. It applied a load to it, and the structure failed where it was already weakest.', by: 'The consistent finding across systems' },
      ],
    },
  ],
  sources: [
    'Betthäuser, B. A., Bach-Mortensen, A. M. & Engzell, P. (2023). A systematic review and meta-analysis of the evidence on learning during the COVID-19 pandemic. Nature Human Behaviour, 7.',
    'Engzell, P., Frey, A. & Verhagen, M. D. (2021). Learning loss due to school closures during the COVID-19 pandemic. PNAS, 118(17).',
    'Education Endowment Foundation. National Tutoring Programme evaluations and the Teaching and Learning Toolkit.',
    'OECD (2023). PISA 2022 Results, Volume I.',
  ],
  related: ['teaching/case-studies/shadow-education', 'teaching/equity/motivation-equity', 'teaching/guides/contexts/online', 'teaching/taxonomies/intervention-intensity'],
}

export default guide
