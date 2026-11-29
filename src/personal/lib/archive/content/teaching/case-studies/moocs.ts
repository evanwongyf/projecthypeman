import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'In 2012, declared “the year of the MOOC”, massive open online courses were going to end the university as we knew it. A decade later they have become a large, useful, profitable industry for professional upskilling and have barely touched the thing they were meant to disrupt. The gap between the two outcomes is a lesson in what education is actually made of.',
  nutshell: [
    'The promise: **free, elite teaching at zero marginal cost** to anyone with a connection.',
    'The reality: **completion rates of roughly 3 to 15 per cent**, and learners who are overwhelmingly **already educated and employed**.',
    'The **San José State / Udacity** experiment with for-credit remedial courses produced **worse pass rates** than face-to-face and was suspended.',
    'What survived: **professional certificates, corporate training, and blended use inside universities** — a real market, a different product.',
    'The general finding: online works best for **motivated, self-regulating, already-skilled learners**, and worst for those who need the most support.',
  ],
  sections: [
    {
      id: 'promise',
      title: 'The 2012 promise',
      blocks: [
        { t: 'p', text: 'Stanford’s artificial intelligence course drew an enrolment reported at around 160,000, and Coursera, Udacity and edX followed within months. The argument was straightforward: the lecture is a broadcast, broadcasts scale at near-zero cost, and therefore the best lecturers could teach everyone. Commentators predicted the collapse of all but a handful of universities.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'What was true', body: 'Scale is real. Millions of people have taken courses they could not otherwise access, and marginal delivery cost is genuinely tiny.' },
            { title: 'What was assumed', body: 'That the lecture was the valuable part of a university. It is the cheapest and most replaceable part.' },
            { title: 'What was ignored', body: 'Assessment, feedback, credential value, peer cohort, pastoral structure, deadlines, and the role of being enrolled in a thing you have paid for.' },
            { title: 'The equity claim', body: 'MOOCs would reach the underserved. Surveys repeatedly found the typical learner to be a degree-holding professional in a wealthy country.' },
          ],
        },
      ],
    },
    {
      id: 'completion',
      title: 'Completion and who actually enrols',
      blocks: [
        {
          t: 'bars',
          title: 'Typical MOOC funnel, indicative',
          decimals: 0,
          unit: '%',
          items: [
            { label: 'Registered', value: 100 },
            { label: 'Viewed any content', value: 55, lo: 40, hi: 70 },
            { label: 'Engaged beyond the first week', value: 25, lo: 15, hi: 35 },
            { label: 'Completed', value: 8, lo: 3, hi: 15 },
            { label: 'Completed among paying certificate learners', value: 55, lo: 40, hi: 70, note: 'Payment changes the picture entirely' },
          ],
          caption: 'Representative of the published figures from Coursera, edX and HarvardX/MITx reports rather than any single course.',
        },
        { t: 'callout', tone: 'note', title: 'Completion is a flawed measure', text: 'Many registrants never intended to finish; browsing two lectures on a topic can be a rational use. But the original claim was about replacing degrees, and for that purpose the funnel matters a great deal.' },
      ],
    },
    {
      id: 'sanjose',
      title: 'The San José State experiment',
      blocks: [
        { t: 'p', text: 'In 2013 San José State University partnered with Udacity to offer low-cost, for-credit online courses, including remedial mathematics, aimed at exactly the students the movement claimed to serve. Pass rates in the online courses were substantially lower than in the equivalent face-to-face classes. The partnership was paused after two semesters, and Udacity pivoted towards corporate and professional training — its founder later describing the original product, in a widely quoted interview, as a lousy one for that purpose.' },
        {
          t: 'table',
          head: ['Group', 'What the result suggested'],
          rows: [
            ['Remedial students', 'Worst outcomes online: least prior knowledge, least self-regulation, most need for structure'],
            ['Matriculated undergraduates', 'Mixed; better when the online course was blended with on-campus support'],
            ['Already-qualified professionals', 'Strong outcomes — the group the product eventually served'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The central asymmetry', text: 'Online self-directed study rewards exactly the skills that underprepared students lack: planning, monitoring, persistence without external structure. An innovation that works best for those who need it least cannot narrow a gap.' },
      ],
    },
    {
      id: 'now',
      title: 'What the sector became, and what transfers',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Professional certificates', body: 'The profitable core: short, credentialed, job-linked courses sold to employed adults, often funded by employers.' },
            { title: 'Online degrees', body: 'Real growth, but as priced, supported, credentialed programmes with cohorts and deadlines — a university, delivered online, not a MOOC.' },
            { title: 'Blended teaching', body: 'Recorded material plus contact time is now ordinary practice, accelerated hugely by the pandemic. This is the durable legacy.' },
            { title: 'Open content', body: 'Enormous public value in the libraries of free material, independent of completion statistics.' },
            { title: 'For school teaching', body: 'The transferable finding: video is a fine delivery medium and a poor course. Structure, feedback, deadlines and relationship are what turn material into learning.' },
            { title: 'For flipped learning', body: 'Works when the in-class time does the hard work and students actually watch beforehand — the same conditions, restated.' },
          ],
        },
        { t: 'quote', text: 'The lecture was never the scarce resource. Attention, feedback, obligation and belonging were.', by: 'The lesson of the decade' },
      ],
    },
  ],
  sources: [
    'Reich, J. & Ruipérez-Valiente, J. A. (2019). The MOOC pivot. Science, 363(6423).',
    'Ho, A. D. et al. (2015). HarvardX and MITx: two years of open online courses. HarvardX Working Paper.',
    'Collins, E. D. (2013). SJSU Plus Augmented Online Learning Environment pilot project report.',
    'Reich, J. (2020). Failure to Disrupt: Why Technology Alone Can’t Transform Education. Harvard University Press.',
  ],
  related: ['teaching/case-studies/one-laptop-per-child', 'teaching/techniques/active-learning/flipped', 'teaching/guides/contexts/online', 'teaching/theories/self-regulated-learning'],
}

export default guide
