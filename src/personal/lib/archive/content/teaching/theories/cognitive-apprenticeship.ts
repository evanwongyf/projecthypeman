import type { Guide } from '../../../guide'
import { APPRENTICESHIP } from '../../../../teaching/mind'

const guide: Guide = {
  intro:
    'A blacksmith\u2019s apprentice can see the work. They watch the master strike, try it, are corrected, and take on more of the job as they get better. School asks learners to acquire something nobody can see: the thinking that produces the answer. Collins, Brown and Holum argued in 1991 that the reason schooling is hard is not that thinking is harder than smithing, but that it is *invisible* — to the student, who cannot watch it, and to the teacher, who cannot watch it go wrong. Cognitive apprenticeship is the attempt to externalise both halves.',
  nutshell: [
    'Teach thinking the way a craft is taught: model it out loud, support the attempt, withdraw the support.',
    'The 1991 paper sets out **sixteen components** across four dimensions: content, method, sequencing and sociology.',
    'Its distinctive moves are **articulation**, **reflection** and **exploration** — the three teachers most often drop.',
    'Modelling includes modelling failure: experts should be seen to flounder, because students who only see clean solutions think floundering is their own defect.',
    'It is a design framework with illustrative programmes behind it, not a package with an effect size.',
  ],
  sections: [
    {
      id: 'the-problem',
      title: 'The problem it is answering',
      blocks: [
        { t: 'p', text: APPRENTICESHIP.problem },
        {
          t: 'callout',
          tone: 'note',
          title: 'What traditional apprenticeship already has',
          text:
            'The four elements below are not an invention of the 1991 paper. They are a description of how a craft has always been taught, which is the point: the authors are asking what it would take to import them into a domain where the work happens inside a head.',
        },
        { t: 'cards', cols: 2, items: APPRENTICESHIP.traditional.map((t) => ({ title: t.name, body: t.body })) },
      ],
    },
    {
      id: 'the-framework',
      title: 'The sixteen components',
      lead: 'Collins, Brown & Holum (1991), pp. 14-15, verbatim.',
      blocks: [
        { t: 'mind-lab', viz: 'apprenticeship-grid' },
        {
          t: 'table',
          caption: 'The complete framework. The component names and glosses are the authors\u2019 own wording.',
          head: ['Dimension', 'Component', 'Gloss'],
          rows: APPRENTICESHIP.framework.flatMap((f) => f.items.map((i, n) => [n === 0 ? `${f.dim} — ${f.gloss}` : '', i.name, i.body])),
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Not a checklist',
          text:
            'The sixteen cells are a design vocabulary. There is no evidence attached to each one individually, no required order, and no claim that a lesson scoring sixteen out of sixteen is better than one scoring nine. Treating the table as an audit instrument is the most common misuse of it.',
        },
      ],
    },
    {
      id: 'the-three',
      title: 'The three that get dropped',
      lead: 'Modelling, coaching and scaffolding are ordinary good teaching. These three are what makes this different.',
      blocks: [
        {
          t: 'cards',
          cols: 3,
          items: [
            { title: 'Articulation', tag: 'say it out loud', body: 'The learner verbalises their knowledge, reasoning or problem-solving while doing it. Not an explanation afterwards of what they did — a commentary during. This is what makes the student\u2019s thinking visible to the teacher.' },
            { title: 'Reflection', tag: 'compare', body: 'The learner compares their own process with an expert\u2019s, or another student\u2019s. The comparison needs both halves present: a model with nothing to compare it against, or an attempt with no model, does not produce it.' },
            { title: 'Exploration', tag: 'pose your own', body: 'The learner frames and solves their own problems. The endpoint of fading: support is withdrawn not only from the solving but from the setting of the task.' },
          ],
        },
        {
          t: 'p',
          text:
            'Notice that all three are forms of making the invisible visible, and that each costs lesson time without producing anything markable. That is why they are the ones that go when a scheme of work is compressed, and it is also why what is left afterwards is indistinguishable from "I do, we do, you do".',
        },
      ],
    },
    {
      id: 'floundering',
      title: 'Modelling failure',
      blocks: [
        { t: 'quote', text: APPRENTICESHIP.floundering, by: 'Collins, Brown & Holum (1991), on Schoenfeld\u2019s problem-solving course' },
        {
          t: 'p',
          text:
            'This is the paper\u2019s sharpest practical claim and the hardest to act on. A worked example shows the path that worked. It does not show the three abandoned approaches, the misread condition, or the moment of deciding to start again — which is most of what expert problem solving consists of. Schoenfeld asked students to bring problems he could not do, in order to be seen not doing them.',
        },
        {
          t: 'example',
          title: 'What it sounds like',
          lines: [
            { label: 'Ordinary modelling', text: '"We integrate by parts, taking u = x and dv = e^x dx, which gives..."' },
            { label: 'Modelling the search', text: '"Right. Products — so parts, probably. Which bit do I differentiate? If I take u = e^x it gets no simpler, so that is the wrong way round. Let me try u = x. Actually, hold on — is this even a product, or could I substitute? Let me check whether the derivative of the inside is sitting there. No. Back to parts."' },
            { label: 'What the second one shows', text: 'That the first move was a guess, that the guess was checked, that a wrong turn was taken and abandoned, and that none of this is a sign of not understanding.' },
            { label: 'What it costs', text: 'Three minutes, and the appearance of competence. Both are real costs and the second is the one teachers mind.' },
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'The evidence, and what it is evidence of',
      blocks: [
        {
          t: 'table',
          caption: 'Reciprocal teaching results reported in Collins, Brown & Holum (1991). Percentage correct on comprehension questions.',
          head: ['Setting', 'Before', 'After', 'Follow-up'],
          rows: APPRENTICESHIP.reciprocal.map((r) => [r.setting, `${r.before}%`, `${r.after}%`, r.note]),
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'What those numbers are and are not',
          text:
            'They are percentage-correct figures from small studies of **reciprocal teaching** — one programme built on this model — reported in a practitioner magazine. They are not effect sizes, not a trial of cognitive apprenticeship as a package, and the first row is individual students in a pilot. Quoting them as "cognitive apprenticeship raises comprehension from 15% to 85%" would be a straightforward misrepresentation.',
        },
        { t: 'list', items: [...APPRENTICESHIP.whyItWorks] },
        {
          t: 'p',
          text:
            'The three programmes the paper uses as illustrations — Palincsar and Brown\u2019s reciprocal teaching, Scardamalia and Bereiter\u2019s procedural facilitation of writing, and Schoenfeld\u2019s mathematical problem solving — were each evaluated separately and each has its own evidence base. Reciprocal teaching in particular has since accumulated a substantial literature. The framework\'s claim is that these three share a structure; the evidence is for the three, not for the structure.',
        },
      ],
    },
    {
      id: 'application',
      title: 'Running it',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: 'Pick a process, not a topic', body: 'Cognitive apprenticeship applies to something that is *done*: constructing a proof, planning an essay, interrogating a source, debugging. If there is no process, there is nothing to make visible.' },
            { title: 'Model it in a shared problem context', body: 'The class must know they are about to do the same task. The paper is explicit that this is what changes how they attend, and what makes the later comparison possible.' },
            { title: 'Hand over in pieces', body: 'Reciprocal teaching hands over one strategy at a time — questioning, then summarising, then predicting, then clarifying — with the teacher doing the rest. Global before local: the whole cycle runs from day one, with the teacher carrying most of it.' },
            { title: 'Insist on commentary', body: 'Articulation is the component that does the diagnostic work. "Tell me what you are doing and why, as you do it" — and tolerate the slowness, because that slowness is the content.' },
            { title: 'Build in the comparison', body: 'After the attempt, put the expert version next to it and ask what differs. Reflection requires both artefacts to be present at once.' },
            { title: 'End with their own problems', body: 'Exploration. If the sequence never reaches the point where learners set their own tasks, the fading has stopped one rung short of the destination.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Think aloud including the dead ends, the backtracking and the checking.',
            'Make at least one lesson per sequence about **process** rather than product.',
            'Have learners narrate while working, in pairs, and listen to what they say.',
            'Withdraw support deliberately and visibly, so they notice they are doing it alone.',
          ],
          dont: [
            'Do not use the sixteen components as a lesson-observation checklist.',
            'Do not drop articulation, reflection and exploration and still call it cognitive apprenticeship — what is left is modelled practice.',
            'Do not present the reciprocal-teaching percentages as the effect of the framework.',
            'Do not model only successful solutions and then wonder why learners give up when stuck.',
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...APPRENTICESHIP.caveats] },
        {
          t: 'p',
          text:
            'Two tensions with the rest of the instructional literature are worth holding onto. First, situated learning and realistic tasks sit awkwardly beside the cognitive-load finding that novices learn procedures better from worked examples than from authentic problems; the resolution is presumably about where in a sequence each belongs, but the framework does not supply it. Second, "modelling expert thinking" is only useful if the expert\u2019s thinking is accessible, and expertise is partly characterised by the automation of steps the expert can no longer report — the expert blind spot. A fluent teacher narrating their own process may be narrating a reconstruction.',
        },
      ],
    },
    {
      id: 'simply',
      title: 'Put simply',
      blocks: [
        {
          t: 'callout',
          tone: 'tip',
          title: 'One sentence',
          text:
            'Do the thinking out loud where they can hear it — wrong turns included — then make them do it out loud where you can hear it, then stop helping.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/instruction/modelling', note: 'The method component, on its own' },
            { path: 'teaching/techniques/instruction/i-do-we-do-you-do', note: 'The stripped-down version, and what it leaves out' },
            { path: 'teaching/differentiation/scaffolding', note: 'Where scaffolding comes from' },
            { path: 'teaching/techniques/instruction/worked-examples', note: 'The tension with authentic tasks for novices' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Collins, A., Brown, J. S., & Holum, A. (1991). Cognitive apprenticeship: making thinking visible. American Educator, 15(3), 6-11, 38-46. — read in full; the framework table and every quotation above are from it.',
    'Collins, A., Brown, J. S., & Newman, S. E. (1989). Cognitive apprenticeship: teaching the crafts of reading, writing, and mathematics. In L. B. Resnick (ed.), Knowing, Learning, and Instruction. Erlbaum. — the original statement.',
    'Palincsar, A. S., & Brown, A. L. (1984). Reciprocal teaching of comprehension-fostering and comprehension-monitoring activities. Cognition and Instruction, 1, 117-175. — the source of the percentages.',
    'Schoenfeld, A. H. (1985). Mathematical Problem Solving. Academic Press. — the problem-solving course.',
  ],
  related: [
    'teaching/techniques/instruction/modelling',
    'teaching/techniques/instruction/i-do-we-do-you-do',
    'teaching/differentiation/scaffolding',
    'teaching/techniques/instruction/worked-examples',
  ],
}

export default guide
