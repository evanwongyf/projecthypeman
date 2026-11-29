import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Every teacher reaches for analogies, and most do it badly: the analogy is offered, students enjoy it, and nobody checks what it taught. The research on analogical reasoning — Gentner’s structure mapping, and the Teaching With Analogies model from science education — turns an instinct into a procedure with a known failure mode.',
  nutshell: [
    'An analogy maps **relations**, not surface features: the point is the structure shared between the familiar and the new.',
    'The **TWA sequence**: introduce the target, recall the analogue, identify similarities, map them explicitly, **state where the analogy breaks down**, draw conclusions.',
    'The breakdown step is the one teachers skip, and it is where misconceptions are created.',
    '**Multiple analogies** for the same concept beat one: each carries different distortions, and together they cancel.',
    'Analogies are most useful for **structure and mechanism**, least useful for definitions and conventions.',
  ],
  sections: [
    {
      id: 'mapping',
      title: 'Structure mapping',
      blocks: [
        { t: 'p', text: 'Gentner’s account: an analogy is good when it maps a system of relations rather than isolated attributes. “An atom is like a solar system” maps the relational structure — small things orbiting a central mass under an attractive force — and not the attributes, since atoms are not hot and planets are not charged. Novices tend to map the attributes, which is the standard source of analogy-induced misconceptions.' },
        {
          t: 'table',
          head: ['Analogy', 'Relations it maps well', 'Where it breaks down'],
          rows: [
            ['Atom as solar system', 'Central mass, orbiting bodies, attractive force', 'Electrons are not little balls in fixed orbits; the force is electrical; quantisation has no analogue'],
            ['Electric current as water in pipes', 'Flow, pressure difference, resistance, series and parallel', 'Water leaks out, charge does not; the pipe is already full of charge; voltage is not a substance'],
            ['Cell as a factory', 'Specialised parts with coordinated functions, inputs and outputs', 'Factories have designers and intentions; cells do not'],
            ['Immune system as an army', 'Detection, defence, memory of past attacks', 'Implies intention and strategy; also carries unhelpful war metaphors for illness'],
            ['Memory as a filing cabinet', 'Storage, retrieval, organisation', 'Memory is reconstructive and changes on retrieval; files do not'],
            ['Plate tectonics as a cracked eggshell', 'Rigid plates on a mobile layer', 'Shell fragments do not move, subduct or form'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The cost of a good analogy', text: 'The better an analogy is, the more confidently students import the parts that do not apply. Every analogy therefore has to be taught with its boundary, explicitly, in the same lesson — not when the misconception shows up in an exam two years later.' },
      ],
    },
    {
      id: 'twa',
      title: 'Teaching With Analogies, as a procedure',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Introduce the target concept', body: 'Say what is being explained before producing the analogy, so students know what they are mapping onto.' },
            { title: '2. Cue the analogue', body: 'Check that students actually know the familiar thing. An analogy to a thing they have never seen is two unknowns.' },
            { title: '3. Identify the relevant features of the analogue', body: 'Out loud, listed. Not all of them — the ones that will carry.' },
            { title: '4. Map the similarities explicitly', body: 'Side by side, in a table if possible: this part corresponds to that part, this relation to that relation.' },
            { title: '5. Say where it breaks down', body: 'Name at least two ways the analogy misleads. Ask students to find a third.' },
            { title: '6. Draw conclusions about the target', body: 'Return to the concept in its own terms. The analogy is a ladder and should be visibly kicked away.' },
          ],
        },
        {
          t: 'example',
          title: 'Current and water, done properly',
          lines: [
            { label: 'Target', text: '“Why does adding a second bulb in series make both dimmer?”' },
            { label: 'Analogue check', text: '“Everyone has seen a hose with a kink in it. What happens to the flow?”' },
            { label: 'Mapping', text: 'Pump → battery. Pressure difference → voltage. Flow rate → current. Narrow pipe → resistance. Two kinks in one loop → two bulbs in series.' },
            { label: 'Breakdown', text: '“Water can leak out of a pipe and be lost; charge cannot. And the wires are already full of charge, so the ‘water’ does not have to travel from the battery to the bulb before anything happens.”' },
            { label: 'Return', text: '“So in the circuit itself: same current everywhere in the loop, shared voltage, lower current, dimmer bulbs.”' },
          ],
        },
      ],
    },
    {
      id: 'using',
      title: 'Choosing and using them well',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Choose analogues from students’ actual experience, which may not be yours.',
            'Use two or three analogies for a difficult concept and compare their failures.',
            'Ask students to generate their own analogy and then critique it — an excellent assessment of understanding.',
            'Keep a departmental list of the analogies used, so students meet consistent ones across teachers.',
            'Return to the analogy later and ask what it got wrong.',
          ],
          dont: [
            'Use an analogy as the explanation. It is a bridge to the explanation.',
            'Leave the breakdown unstated because it complicates a neat picture.',
            'Reuse an analogy that the class has already absorbed incorrectly; replace it.',
            'Assume shared cultural references — many analogies travel badly between contexts and generations.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'Relation to concrete examples and bridging', text: 'Analogies, multiple concrete examples and Clement’s bridging analogies all work on the same problem: getting from what the student has to what they need. Examples vary the surface and keep the structure; analogies keep the structure and change the domain entirely, which is why they are more powerful and more dangerous.' },
      ],
    },
  ],
  sources: [
    'Gentner, D. (1983). Structure-mapping: a theoretical framework for analogy. Cognitive Science.',
    'Glynn, S. M. (1991). Explaining science concepts: a Teaching-With-Analogies model.',
    'Clement, J. (1993). Using bridging analogies and anchoring intuitions. Journal of Research in Science Teaching.',
    'Richland, L. E. & Simms, N. (2015). Analogy, higher order thinking and education. WIREs Cognitive Science.',
  ],
  related: ['teaching/techniques/instruction/explaining', 'teaching/techniques/learning-strategies/concrete-examples', 'teaching/theories/conceptual-change', 'teaching/subjects/science'],
}

export default guide
