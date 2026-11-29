import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'One Laptop Per Child promised to transform education in poor countries by giving every child a rugged, cheap, constructionist computer. It built the machine, shipped millions, and produced almost no measurable gain in learning. The case is the standard reference for what happens when technology is introduced as the intervention rather than as a tool inside one.',
  nutshell: [
    'Founded in 2005 by Nicholas Negroponte at MIT; the XO laptop aimed at a hundred-dollar price point, reaching roughly two hundred dollars in practice.',
    'The theory was **constructionist** (Papert): give children a machine and they will learn by building, with minimal instruction.',
    'Randomised evaluations, most notably in **Peru (around 300 schools)**, found **no effect on maths or reading**, and modest gains on some cognitive tests.',
    'Computers were used, but mostly **not for the intended learning**, and teacher training and curriculum integration were thin.',
    'The lesson generalises: **devices change outcomes only when they change teaching**, and usually only for specific, well-specified uses.',
  ],
  sections: [
    {
      id: 'theory',
      title: 'The theory, and why it was attractive',
      blocks: [
        { t: 'p', text: 'Seymour Papert’s constructionism holds that people learn best by making things they care about and sharing them. His Logo work in the 1980s showed children programming turtles to draw shapes and, in the process, meeting mathematical ideas. OLPC extended this to a development claim: in places with few teachers and poor schools, a laptop could bypass the bottleneck and let children teach themselves.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'What was genuinely impressive', body: 'The hardware: low power, sunlight-readable screen, mesh networking, rugged, repairable, and a genuine push on the global price of computing.' },
            { title: 'The saturation principle', body: 'Give a laptop to every child, to own, including at home — not a shared computer room. This was deliberate and well argued.' },
            { title: 'The implicit assumption', body: 'That the binding constraint was access to the machine, and that pedagogy, curriculum and teacher capacity would follow.' },
            { title: 'Why governments bought it', body: 'A visible, photogenic, fast intervention. Buying laptops is far easier politically than reforming teacher education.' },
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'What the evaluations found',
      blocks: [
        {
          t: 'table',
          head: ['Study', 'Setting', 'Finding'],
          rows: [
            ['Cristia et al. (IDB, 2012)', 'Peru, randomised across around 300 rural schools', 'Large increase in computer access and use; no effect on maths or language test scores; small gains on some cognitive ability measures'],
            ['Uruguay, Plan Ceibal', 'National, universal coverage', 'Near-universal access achieved; little measurable effect on standardised results, though digital access and equity improved'],
            ['Various home-computer studies', 'US, Romania, China', 'Home computers can reduce attainment when they displace study time; effects depend entirely on use'],
            ['Programmes combining devices with structured software and teacher training', 'India, various', 'Positive effects, notably for adaptive maths software with dedicated time — the device was the delivery mechanism, not the intervention'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The usage finding', text: 'In Peru, laptops were used, but mostly for games and general applications rather than the intended constructionist activity. Children taught themselves to use the machine, which is not the same as teaching themselves mathematics.' },
      ],
    },
    {
      id: 'why',
      title: 'Why it did not work',
      blocks: [
        {
          t: 'levels',
          caption: 'Each layer that was missing reduced the effect of the layer above.',
          items: [
            { name: 'Hardware', body: 'Delivered, and genuinely good. Breakages, charging in schools without reliable power, and repair chains were real but surmountable problems.' },
            { name: 'Software and content', body: 'Thin, English-dominated and poorly matched to local curricula. The gap between a programming environment and a curriculum is enormous.' },
            { name: 'Teacher capability', body: 'Little training, and the pedagogy asked teachers to abandon their established practice for one they had never seen. Most used the laptops as an add-on or not at all.' },
            { name: 'Curriculum integration', body: 'No change to what was taught or assessed, so laptop time competed with syllabus time and lost.' },
            { name: 'System support', body: 'No technicians, no connectivity in many places, no monitoring of use.' },
          ],
        },
      ],
    },
    {
      id: 'lessons',
      title: 'The transferable lessons',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Specify the learning use before the purchase: which subject, which task, which lesson, which evidence.',
            'Budget for training, technicians and content at several times the hardware cost.',
            'Prefer technology with a tight evidence base and a narrow purpose — adaptive practice software, text to speech, simulation — over general-purpose devices.',
            'Evaluate on learning, and be willing to find nothing.',
            'Treat connectivity, power and repair as part of the intervention.',
          ],
          dont: [
            'Assume access equals use, or that use equals learning.',
            'Expect children to teach themselves a curriculum without structure, except in a narrow set of conditions.',
            'Let a procurement decision stand in for a pedagogical one.',
            'Dismiss the whole field: well-specified educational technology does work, which is exactly why vague deployments are costly.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'The fair verdict on Papert', text: 'Constructionism is not refuted by OLPC. Papert’s ideas work in settings with strong teacher support, time and a culture of making. What failed was the claim that the machine alone could substitute for all of that, in the places with the least of it.' },
      ],
    },
  ],
  sources: [
    'Cristia, J., Ibarrarán, P., Cueto, S., Santiago, A. & Severín, E. (2012). Technology and child development: evidence from the One Laptop per Child program. IDB Working Paper.',
    'Papert, S. (1980). Mindstorms: Children, Computers and Powerful Ideas.',
    'Warschauer, M. & Ames, M. (2010). Can One Laptop per Child save the world’s poor? Journal of International Affairs.',
    'Escueta, M., Quan, V., Nickow, A. J. & Oreopoulos, P. (2017). Education technology: an evidence-based review. NBER.',
  ],
  related: ['teaching/case-studies/hole-in-the-wall', 'teaching/concepts/technology-frameworks', 'teaching/philosophies/progressivism', 'teaching/case-studies/moocs'],
}

export default guide
