import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Most instructional design breaks a complex skill into pieces, teaches the pieces, and hopes they reassemble. They usually do not. Jeroen van Merriënboer\u2019s **four-component instructional design** model starts from the opposite premise: the whole task is the unit of instruction from the first lesson, and everything else in the design exists to make a whole task survivable. The result is a blueprint with exactly four components — learning tasks, supportive information, procedural information, and part-task practice — each with its own rules about when it is delivered and when it is withdrawn. It is the most complete answer cognitive load theory has produced to the question "what does a whole course look like?"',
  nutshell: [
    'Four components: **learning tasks**, **supportive information**, **procedural information**, **part-task practice**.',
    'Whole tasks from the start, ordered in **task classes** of equivalent difficulty, simple to complex.',
    'Inside each class, support **fades to zero**; then the next class raises difficulty and support returns. A sawtooth, not a ramp.',
    'Supportive information (the theory) is given **before** a class and stays available. Procedural information (the how-to) is given **during** the task and is faded fast.',
    'Part-task practice is isolated drill, allowed **only** for routines that must become automatic and only after they have appeared in a whole task.',
    'The **Ten Steps to Complex Learning** is the same model written as a design procedure.',
    'Meta-analysis (Costa, Miranda & Melo, 2022): **d = 0.79**, with level of study a significant moderator favouring higher education.',
  ],
  sections: [
    {
      id: 'history',
      title: 'Where it came from',
      blocks: [
        {
          t: 'steps',
          items: [
            {
              title: 'The problem: compartmentalisation and fragmentation',
              body: 'Traditional design analyses a complex skill into objectives and teaches each separately. Van Merriënboer\u2019s diagnosis is that this produces three failures — compartmentalisation (knowledge types taught apart never coordinate), fragmentation (parts never integrate) and the transfer paradox (the design that maximises performance on the training task is not the design that maximises transfer).',
            },
            {
              title: '1990s — from Sweller to a blueprint',
              body: 'Cognitive load theory had established what overloads working memory and produced effects — worked example, split attention, redundancy, completion. What it did not have was an architecture for a whole curriculum. 4C/ID is built to be exactly that: every load-reducing effect appears in it as a rule about *when* a component is delivered.',
            },
            {
              title: '2002 — "Blueprints for complex learning"',
              body: 'The ETR&D paper (50(2), 39–64) that most people cite: the four components, the task-class structure, the support levels, and the argument that complex learning is about integration and coordination rather than accumulation.',
            },
            {
              title: '2007, 2013, 2018 — the Ten Steps',
              body: 'Van Merriënboer and Kirschner publish *Ten Steps to Complex Learning*, the model turned into a sequence a designer can actually follow, in successive editions. The Ten Steps is not a fifth component; it is the four components with an order of work attached.',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'Where it is used',
          text: 'Medical and nursing education, aviation, software engineering, vocational and technical training — fields where the terminal skill is unambiguously complex, is performed whole, and has a professional standard attached. It is used far less in general schooling, and the meta-analytic moderator below is consistent with that: the effect is larger in higher education.',
        },
      ],
    },
    {
      id: 'components',
      title: 'The four components',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Learning tasks', body: 'The backbone. Whole tasks that call on all the constituent skills at once, ordered in task classes from simple to complex, with support fading to zero inside each class. A task class is a set of tasks of equivalent difficulty: the first is a worked example, the last is unsupported, then the next class raises the difficulty and support returns.', tag: 'whole, concrete, authentic' },
            { title: 'Supportive information', body: 'What learners need for the non-recurrent, reasoning parts of the task: mental models of how the domain is organised and cognitive strategies for approaching problems. Presented per task class, before the class begins, and left available throughout. It is studied, not drilled — it has to be elaborated into what the learner already knows.', tag: 'the theory, available throughout' },
            { title: 'Procedural information', body: 'The step-by-step how-to for the recurrent, routine parts: the rules that should end up automated. Given exactly when first needed, in the middle of the task, as instance-level instruction and corrective feedback — then faded quickly as the routine is mastered. Keeping it visible after that is redundancy, which costs working memory.', tag: 'just in time, then faded' },
            { title: 'Part-task practice', body: 'Additional repetitive drill on a single routine, added only when whole-task practice cannot supply enough repetitions for the automaticity the whole skill needs. It starts *after* the routine has been met in a whole task, so the drill has something to attach to. This is the one place 4C/ID endorses isolated drill.', tag: 'only for routines that must be automatic' },
          ],
        },
        {
          t: 'table',
          caption: 'The distinction that organises everything: recurrent versus non-recurrent skill.',
          head: ['', 'Non-recurrent (varies case to case)', 'Recurrent (same every time)'],
          rows: [
            ['Target state', 'Schema-based problem solving and reasoning', 'Rule-based automaticity'],
            ['Supported by', 'Supportive information', 'Procedural information'],
            ['Delivered', 'Before the task class, kept available', 'During the task, at first use'],
            ['Withdrawn', 'Not withdrawn — elaborated', 'Faded quickly'],
            ['Extra practice', 'More whole tasks', 'Part-task practice, if needed'],
            ['Example (clinical)', 'Deciding what is wrong with this patient', 'Taking a blood pressure correctly'],
          ],
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'The single most useful idea in the model',
          text: 'Split your skill into the parts that *vary* and the parts that are *always the same*, and then treat them completely differently. Almost every design mistake 4C/ID is built to prevent comes from supporting one the way you should support the other: drilling judgement, or theorising a routine.',
        },
      ],
    },
    {
      id: 'the-sawtooth',
      title: 'Task classes and the fading of support',
      blocks: [
        { t: 'practice-lab', viz: 'fourcid-blueprint' },
        {
          t: 'table',
          caption: 'The four standard support levels within a task class, from van Merriënboer, Clark & de Croock (2002). The percentage is how much of the solution the learner produces.',
          head: ['Level', 'Learner produces', 'What it is'],
          rows: [
            ['Worked example', '0%', 'The learner studies a complete solution with every step given.'],
            ['Completion task', '35%', 'Part of the solution is given; the learner finishes it.'],
            ['Reverse completion', '65%', 'The learner does the early steps; the end is given.'],
            ['Conventional task', '100%', 'The whole task, unsupported. The last task in the class.'],
          ],
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Why support returns', body: 'Each new task class is harder, so the learner is a relative novice again within it. The worked-example effect reverses with expertise — this is the **expertise reversal effect** — so support has to be reinstated at the start of each class and withdrawn again. That is why the profile is a sawtooth and not a single ramp.', tag: 'the shape' },
            { title: 'Why the whole task comes first', body: 'If the first thing a learner meets is a part, they have no structure to hang it on and no reason to coordinate it with anything. A worked example of the *whole* task is simpler than performing a part of it, because studying costs less than producing.', tag: 'the counterintuitive bit' },
            { title: 'Reverse completion is not an oddity', body: 'Giving the *end* of the solution and asking for the start forces backward reasoning from the goal, which is closer to how an expert approaches an unfamiliar case than forward step-following is. It is the level most designers leave out, and the one that does the most work.', tag: 'the overlooked level' },
            { title: 'Variability within the class', body: 'Tasks inside a class must be equivalent in difficulty but **varied** in surface and context, or the learner induces a procedure rather than a schema. This is the transfer paradox in operational form: variability depresses performance during training and raises it afterwards.', tag: 'non-negotiable' },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The two most common implementation failures',
          text: 'First, fading that never finishes: every task in the class retains some scaffolding, so the learner is never asked to perform unsupported before the difficulty increases. Second, task classes that differ in *content* rather than in *difficulty* — which makes them a topic list, not a 4C/ID sequence, and removes the entire mechanism.',
        },
      ],
    },
    {
      id: 'ten-steps',
      title: 'The Ten Steps, as a design procedure',
      blocks: [
        {
          t: 'list',
          ordered: true,
          items: [
            'Design learning tasks',
            'Sequence task classes',
            'Set performance objectives',
            'Design supportive information',
            'Analyse cognitive strategies',
            'Analyse mental models',
            'Design procedural information',
            'Analyse cognitive rules',
            'Analyse prerequisite knowledge',
            'Design part-task practice',
          ],
        },
        {
          t: 'callout',
          tone: 'fact',
          title: 'Read the order',
          text: 'Steps 1–3 are learning tasks, 4–6 supportive information, 7–9 procedural information, 10 part-task practice. Analysis comes *after* the design of the thing it serves in each block, which is the reverse of conventional ADDIE-style practice. The claim is that you cannot know what analysis you need until you know what task the learner will be doing. In practice only steps 1, 2, 4 and 7 are always required — the analysis steps are done on demand, where the design turns out to need them.',
        },
      ],
    },
    {
      id: 'evidence',
      title: 'Evidence and critiques',
      blocks: [
        {
          t: 'table',
          caption: 'The meta-analytic estimate. Abstract read directly at the publisher; the full text is paywalled, so no study count is stated here.',
          head: ['Source', 'Estimate', 'Note'],
          rows: [
            ['Costa, Miranda & Melo (2022), Learning Environments Research 25, 445–463', 'd = 0.79', 'Level of study was a significant moderator: the effect was larger in higher education.'],
          ],
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'The component effects are well established', body: 'Worked examples, completion problems, expertise reversal, redundancy, split attention, variability of practice — each has its own literature, much of it experimental, and 4C/ID is in large part an assembly of them. That is a real strength: the parts were tested before the whole was proposed.', tag: 'for' },
            { title: 'The whole model is tested less often', body: 'Evaluating a complete 4C/ID curriculum against a complete alternative is expensive, so the studies that do it tend to be small, local, and run by people committed to the model. A pooled d of 0.79 across such studies should be read with the usual caution about allegiance and publication bias.', tag: 'against' },
            { title: 'It is extremely labour-intensive', body: 'A full blueprint demands skill decomposition, task-class design, variability specification and separate information streams. For a short course this is disproportionate, and the honest advice is to take the recurrent/non-recurrent split and the fading sawtooth without building the rest.', tag: 'the practical objection' },
            { title: 'It assumes a stable, analysable skill', body: 'The model works best where there is a professional standard to decompose. For genuinely ill-structured domains — writing, historical argument, design — the decomposition is contestable, and critics argue that imposing one bakes a particular theory of the subject into the course.', tag: 'the scope objection' },
            { title: 'Compared with problem-based learning', body: 'Both put the whole problem first. PBL withholds instruction on principle; 4C/ID front-loads supportive information and insists on it. Where they have been compared, 4C/ID\u2019s guidance tends to win on efficiency; PBL defenders answer that the comparison measures the wrong outcome.', tag: 'the family argument' },
            { title: 'Compared with Merrill\u2019s First Principles', body: 'Merrill\u2019s five principles are a distillation across models and include 4C/ID as one of their sources. The relationship is not rivalry: First Principles tells you what any good design must do; 4C/ID tells you how to build one.', tag: 'the family tree' },
          ],
        },
      ],
    },
    {
      id: 'practice',
      title: 'Building one',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Write the terminal whole task', body: 'One sentence describing what a competent person does, whole, at the end. If you cannot write it, the course has no backbone and no amount of component design will supply one.' },
            { title: '2. Split recurrent from non-recurrent', body: 'Two columns. Which parts are identical every time, and which require judgement? This single division determines which information stream each part gets.' },
            { title: '3. Define three or four task classes', body: 'Equivalent difficulty inside each, rising between them. Say explicitly what makes class 2 harder than class 1 — number of variables, time pressure, incompleteness of the data, conflicting goals.' },
            { title: '4. Lay out the fading inside class 1', body: 'Worked example, completion, reverse completion, conventional. Four tasks minimum. Then do it again for class 2.' },
            { title: '5. Write the supportive information per class', body: 'The mental model and the strategy, given before the class starts, kept available. Not a lecture on the whole subject at the start of the course.' },
            { title: '6. Place the procedural information in the task', body: 'At the moment of first use, not before. A card, a prompt, a demonstration — then take it away.' },
            { title: '7. Add part-task practice last, and only if needed', body: 'Ask: does the whole-task sequence supply enough repetitions of this routine for it to become automatic? If yes, add nothing.' },
          ],
        },
        {
          t: 'example',
          title: 'A worked blueprint: teaching a Year 12 class to write a source-based history essay',
          lines: [
            { label: 'Terminal task', text: 'Given three unseen sources and a question, produce an argued essay that uses the sources as evidence and addresses their provenance.' },
            { label: 'Recurrent', text: 'Referencing a source correctly; writing a topic sentence; the structure of a paragraph. These get procedural information and, if needed, part-task practice.' },
            { label: 'Non-recurrent', text: 'Deciding what the question is really asking; judging which source bears on it; weighing conflicting evidence. These get supportive information — a model of how historians argue, and a strategy for interrogating a source.' },
            { label: 'Task class 1', text: 'Two sources, agreeing, on a familiar topic. Worked example essay annotated; then a completion task with the argument given and the evidence missing; then reverse completion with the evidence given and the conclusion missing; then one unsupported.' },
            { label: 'Task class 2', text: 'Three sources, one of which contradicts the others. Support returns to worked-example level, then fades again.' },
            { label: 'Task class 3', text: 'Three sources, one unreliable, on an unfamiliar topic — the terminal task. Same fade.' },
            { label: 'What is not done', text: 'A term of paragraph drills before the first essay. In this model the paragraph drill, if it happens at all, happens after a whole essay has made clear what a paragraph is for.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Start with a whole task, even if the whole task on day one is a worked example you simply read together.',
            'Vary surface and context within a task class, and accept that performance will dip.',
            'Fade all the way to unsupported before raising difficulty.',
            'Withdraw procedural information once the routine holds — leaving it up is redundancy, and redundancy costs.',
          ],
          dont: [
            'Build task classes out of topics. They are difficulty levels, not units.',
            'Deliver all the theory in week one. Supportive information is per class, for a reason.',
            'Reach for part-task practice first. It is the fourth component and the last design step.',
            'Attempt a full blueprint for a six-hour course. Take the two ideas that pay, and leave the apparatus.',
          ],
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/theories/cognitive-load', note: 'the theory 4C/ID operationalises' },
            { path: 'teaching/techniques/instruction/worked-examples', note: 'the first rung of the fading sequence, in detail' },
            { path: 'teaching/theories/expertise', note: 'why support has to be reinstated at each new class' },
            { path: 'teaching/motivation/instructional-design-frameworks', note: 'where 4C/ID sits among the other design models' },
            { path: 'teaching/theories/transfer-of-learning', note: 'the transfer paradox, which the variability rule is built to answer' },
            { path: 'teaching/techniques/methodologies/problem-based-learning', note: 'the whole-task approach that withholds the guidance 4C/ID insists on' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Van Merriënboer, J. J. G., Clark, R. E., & de Croock, M. B. M. (2002). Blueprints for complex learning: the 4C/ID-model. Educational Technology Research and Development, 50(2), 39–64.',
    'Van Merriënboer, J. J. G., & Kirschner, P. A. (2018). Ten Steps to Complex Learning (3rd edn). Routledge.',
    'Costa, J. M., Miranda, G. L., & Melo, M. (2022). Four-component instructional design (4C/ID) model: a meta-analysis on use and effect. Learning Environments Research, 25, 445–463. Abstract read directly; full text paywalled.',
    'Sweller, J., van Merriënboer, J. J. G., & Paas, F. (1998). Cognitive architecture and instructional design. Educational Psychology Review, 10(3), 251–296.',
    'Kalyuga, S., Ayres, P., Chandler, P., & Sweller, J. (2003). The expertise reversal effect. Educational Psychologist, 38(1), 23–31.',
    'Merrill, M. D. (2002). First principles of instruction. Educational Technology Research and Development, 50(3), 43–59.',
  ],
  related: [
    'teaching/theories/cognitive-load',
    'teaching/theories/expertise',
    'teaching/theories/transfer-of-learning',
    'teaching/motivation/instructional-design-frameworks',
    'teaching/techniques/instruction/worked-examples',
    'teaching/techniques/methodologies/problem-based-learning',
  ],
}

export default guide
