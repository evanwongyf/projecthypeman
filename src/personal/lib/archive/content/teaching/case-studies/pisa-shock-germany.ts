import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'When the first PISA results were published in December 2001, Germany discovered it was mediocre. The reaction — the PISA-Schock — was a national crisis of confidence that produced two decades of reform, and it remains the clearest example of an international assessment changing a country’s education policy. It also shows what such a shock does and does not fix.',
  nutshell: [
    'PISA 2000 placed Germany **below the OECD average** in reading, with the **strongest link between social background and results** of any participating country.',
    'The shock was less about the average than about **inequality** and about the gap for children of immigrants.',
    'Reforms: **national education standards**, comparative testing, more all-day schooling, early years investment, and reform of the early tracking system in some states.',
    'By the 2010s Germany had moved to **above the OECD average** and the social gradient had narrowed, though not disappeared.',
    'Scores **declined again after 2018 and sharply in 2022**, which is the part of the story usually left out.',
  ],
  sections: [
    {
      id: 'shock',
      title: 'Why it was a shock',
      blocks: [
        { t: 'p', text: 'Germany had a strong self-image as a country of education and vocational excellence. PISA 2000 showed reading, mathematics and science results below the OECD average, a long tail of very low performers, and the strongest relationship between socio-economic status and attainment in the study. For a system that selected children into different school types at ten or twelve, the finding that background predicted outcomes so strongly was politically explosive.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'The tracking question', body: 'Children were sorted into Hauptschule, Realschule and Gymnasium at around age ten. PISA showed the sorting tracked social class closely and was hard to reverse later.' },
            { title: 'Migration and language', body: 'Large gaps for children with a migration background, especially second-generation children schooled entirely in Germany — which ruled out the easy explanation.' },
            { title: 'Half-day schooling', body: 'Most schools finished at lunchtime, leaving learning support to families — an arrangement that advantaged families with resources.' },
            { title: 'No national standards', body: 'Education is a state responsibility; there was no common definition of what students should know, and no comparative data before PISA.' },
          ],
        },
      ],
    },
    {
      id: 'reforms',
      title: 'What Germany did',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. National education standards (2003 onwards)', body: 'The states agreed common standards in core subjects, with an institute (IQB) to monitor them — a significant change in a federal system.' },
            { title: '2. Comparative assessment', body: 'Regular national testing and state comparisons, so performance differences were visible.' },
            { title: '3. All-day schools', body: 'Major federal investment from 2003 in Ganztagsschulen, extending the school day and adding support.' },
            { title: '4. Early years and language', body: 'Expansion of early childhood provision and language screening and support before school entry.' },
            { title: '5. Structural reform in some states', body: 'Several states merged lower tracks into two-track systems, delaying or softening selection. Others did not; the federal structure makes this uneven.' },
            { title: '6. Research infrastructure', body: 'A serious empirical education research community was built where little had existed.' },
          ],
        },
        {
          t: 'bars',
          title: 'Germany’s PISA reading score (points), selected cycles',
          decimals: 0,
          unit: '',
          min: 450,
          max: 520,
          refs: [{ at: 487, label: 'approx. OECD average' }],
          items: [
            { label: '2000', value: 484 },
            { label: '2006', value: 495 },
            { label: '2012', value: 508 },
            { label: '2018', value: 498 },
            { label: '2022', value: 480, note: 'Sharp fall, as in most OECD countries' },
          ],
          caption: 'Approximate published means. The shape — a decade of improvement, then decline — matters more than the exact values.',
        },
      ],
    },
    {
      id: 'lessons',
      title: 'What the case shows',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Comparison creates political will', body: 'Nothing in the German data was new to researchers. Being ranked against other countries made it unignorable. This is the main mechanism by which PISA changes policy.' },
            { title: 'Shocks produce action, not always the right action', body: 'Some responses were well targeted (early years, language, all-day schools); others were symbolic. A crisis is a poor filter for quality.' },
            { title: 'Structural inequality is sticky', body: 'The social gradient narrowed but Germany still shows a stronger link between background and attainment than most comparable systems.' },
            { title: 'Gains can reverse', body: 'The 2022 decline — attributed to the pandemic, teacher shortages and a rising share of students needing language support — shows that reform is not a ratchet.' },
            { title: 'Beware single-indicator governance', body: 'PISA measures a narrow slice. Germany’s vocational system, one of its genuine strengths, is largely invisible in it.' },
            { title: 'The comparison trap', body: 'Other countries drew the lesson “copy Finland”, which mostly failed. Germany’s own useful reforms were the ones addressing its specific diagnosis.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Parallel shocks', text: 'Japan’s yutori (relaxed education) reforms were partly reversed after perceived PISA decline in 2003–2006; Poland reformed its lower secondary structure and saw large gains; Sweden’s long PISA decline triggered its own national debate. The pattern — international comparison as a domestic political instrument — is now a standard feature of education policy.' },
      ],
    },
  ],
  sources: [
    'OECD. PISA country notes for Germany, 2000–2022.',
    'Ertl, H. (2006). Educational standards and the changing discourse on education: the reception and consequences of the PISA study in Germany. Oxford Review of Education, 32(5).',
    'Klieme, E. et al. (2010). PISA 2009 Bilanz nach einem Jahrzehnt.',
    'Waldow, F. (2009). What PISA did and did not do: Germany after the PISA shock. European Educational Research Journal, 8(3).',
  ],
  related: ['teaching/case-studies/finland', 'teaching/case-studies/singapore-system', 'teaching/concepts/streaming-and-tracking', 'teaching/concepts/equity-and-meritocracy'],
}

export default guide
