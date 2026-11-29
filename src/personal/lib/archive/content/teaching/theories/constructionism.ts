import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Seymour Papert worked with Piaget, then spent his career arguing that children build knowledge best when they are building something public and personally meaningful — a program, a robot, a model, a game. Constructionism is constructivism plus a workbench. It produced Logo, Scratch, LEGO Mindstorms and most of what we now call maker education, and it has a long record of being oversold.',
  nutshell: [
    '**Constructivism**: knowledge is built in the head. **Constructionism**: it is built best while building something shareable in the world.',
    'Key ideas: **objects to think with**, **powerful ideas**, **low floor, high ceiling, wide walls**, and **debugging as an attitude to error**.',
    'The strongest classroom legacy is **Scratch** and block-based programming, with good evidence for engagement and some for computational concepts.',
    'The weakness is the same as all discovery-oriented approaches: **without guidance, structure and assessment, many students build without learning the intended idea**.',
    'Best read as **a complement to explicit instruction**, not a replacement: teach the concept, then build with it, then debug.',
  ],
  sections: [
    {
      id: 'ideas',
      title: 'The core ideas',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Objects to think with', body: 'A physical or digital object that makes an abstract idea manipulable. The Logo turtle makes geometry something you can walk. Papert’s own example was the gears he played with as a child, which made ratio intuitive.' },
            { title: 'Powerful ideas', body: 'Big, general, usable concepts — recursion, feedback, variable, systematic debugging — that pay off far beyond the task where they were met.' },
            { title: 'Low floor, high ceiling, wide walls', body: 'Resnick’s design criteria: easy to start, possible to go far, and open to many kinds of project so students can follow their own interests.' },
            { title: 'Debugging', body: 'Error reframed as information rather than failure. “It is not wrong; it is not doing what you wanted yet.” One of the genuinely transferable attitudes of the tradition.' },
            { title: 'Hard fun', body: 'Papert’s phrase, from watching children choose difficult projects. Engagement comes from meaningful difficulty, not from easiness.' },
            { title: 'Public artefacts', body: 'Sharing the thing built creates an audience, which raises standards and makes feedback natural.' },
          ],
        },
        { t: 'quote', text: 'Better learning will not come from finding better ways for the teacher to instruct, but from giving the learner better opportunities to construct.', by: 'Seymour Papert' },
      ],
    },
    {
      id: 'evidence',
      title: 'What the evidence shows',
      blocks: [
        {
          t: 'table',
          head: ['Claim', 'Evidence'],
          rows: [
            ['Children enjoy and persist at building projects', 'Strong, consistently reported'],
            ['Block programming teaches programming concepts', 'Reasonable: sequence, loops, conditionals and events transfer to text languages with support'],
            ['Programming teaches general thinking skills', 'Weak. Reviews of Logo and later of coding find limited far transfer; claims about “learning to think” are not supported'],
            ['Unguided construction teaches the intended curriculum content', 'Weak. This is the core critique: students build successfully while missing the concept the activity was for'],
            ['Making improves attitudes to STEM', 'Moderate, with selection effects in many studies'],
            ['Guided versions outperform open ones', 'Consistent with the wider literature on guidance during instruction'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The Logo lesson', text: 'Through the 1980s, Logo was widely believed to teach general problem solving. Pea and Kurland’s evaluations found little evidence of transfer, and the enthusiasm collapsed. The same claim is now routinely made for coding and for maker spaces, with the same weak support.' },
      ],
    },
    {
      id: 'practice',
      title: 'Making it work in a classroom',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Name the concept the build is for', body: 'If the lesson is about variables, say so, and design a project that cannot be completed without one.' },
            { title: '2. Teach the component skills first', body: 'Explicit instruction on the blocks, the tool, the technique. Discovery of the tool wastes the time that should go on the idea.' },
            { title: '3. Use worked examples and remixing', body: 'Start from a working project and modify it. Use–modify–create is better evidenced than create-from-blank.' },
            { title: '4. Constrain the project', body: 'Wide walls, but not infinite: a theme, a size limit, required features. Unconstrained projects produce elaborate work with no common content.' },
            { title: '5. Make the thinking visible', body: 'Design journals, planning sheets, pair programming with roles, and a requirement to explain how it works.' },
            { title: '6. Assess the concept, not the artefact', body: 'A beautiful game that uses no loops has not met the objective. Ask students to point at where the concept lives in their project.' },
            { title: '7. Share publicly', body: 'A showcase, a gallery, a class remix session. The audience is part of the method.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Use–modify–create', text: 'Lee and colleagues’ progression is the practical answer to the guidance problem: students first use a working artefact, then modify it in specified ways, then create their own. Each stage carries less support and more ownership.' },
      ],
    },
    {
      id: 'legacy',
      title: 'The legacy, and the recurring error',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Scratch', body: 'Resnick’s team at MIT built the most successful constructionist tool: millions of users, a sharing community, and a genuine on-ramp to programming.' },
            { title: 'Physical computing', body: 'micro:bit, Arduino, LEGO robotics: objects to think with, now cheap enough for class sets.' },
            { title: 'Maker education', body: 'A broad movement with the same strengths and the same risk of activity without content.' },
            { title: 'The recurring error', body: 'Buying the tool and expecting the pedagogy. OLPC is the largest and most expensive example; a cupboard of unused robotics kits is the common small one.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'A fair reading', text: 'Papert was right that building things is a powerful way to learn and that schools underuse it. He was wrong, or at least unsupported, in the stronger claim that construction can replace instruction. The practical synthesis — explicit teaching of components, then guided building, then reflection — is well supported and is what good computing teachers already do.' },
      ],
    },
  ],
  sources: [
    'Papert, S. (1980). Mindstorms: Children, Computers and Powerful Ideas.',
    'Resnick, M. (2017). Lifelong Kindergarten. MIT Press.',
    'Pea, R. D. & Kurland, D. M. (1984). On the cognitive effects of learning computer programming.',
    'Lee, I. et al. (2011). Computational thinking for youth in practice. ACM Inroads.',
  ],
  related: ['teaching/theories/constructivism', 'teaching/techniques/active-learning/project-based', 'teaching/case-studies/one-laptop-per-child', 'teaching/techniques/active-learning/inquiry'],
}

export default guide
