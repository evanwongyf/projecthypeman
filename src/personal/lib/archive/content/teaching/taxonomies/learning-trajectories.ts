import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'A learning trajectory is three things at once: a goal, a developmental progression of how children’s thinking about that goal actually changes, and the activities matched to each level. Clements and Sarama built them for early mathematics from decades of research, and they are the most concrete answer available to the question “what comes next for this child?”.',
  nutshell: [
    'Three parts: **goal**, **developmental progression**, **instructional tasks** matched to each level.',
    'The progression is **empirical** — it describes what children actually do, including the clever wrong strategies.',
    'They turn assessment into teaching: once you know the level, the next task is **specified**, not invented.',
    'Best developed in **early number, counting, addition and subtraction, geometry and measurement**.',
    'Risk: used as a checklist to tick, they become a scheme of work. Used as a diagnostic, they are a powerful teaching tool.',
  ],
  sections: [
    {
      id: 'counting',
      title: 'An example: the counting trajectory',
      blocks: [
        {
          t: 'levels',
          caption: 'Abridged from Clements and Sarama. Ages are typical and vary widely.',
          items: [
            { name: 'Pre-counter', body: 'No verbal counting. Help: counting songs, rhythmic counting, one-to-one matching games.' },
            { name: 'Chanter', body: 'Says number words in a sing-song, not yet as separate words. Help: counting with a clear beat, pointing with the adult.' },
            { name: 'Reciter', body: 'Says the sequence but does not coordinate it with objects; counts the same object twice. Help: moving objects while counting, counting in a line.' },
            { name: 'Corresponder', body: 'One tag per object, but may not know the last word is the total. Help: “how many?” asked immediately after counting.' },
            { name: 'Counter (small numbers)', body: 'Counts a set and answers how many. Help: counting in different arrangements, including scattered.' },
            { name: 'Producer', body: 'Can count out a requested number from a larger pile. Help: “give me seven” tasks, with checking.' },
            { name: 'Counter on', body: 'Starts from a given number rather than from one: counts on from 5 to add 3. Help: hidden-set tasks, number lines, “start at five” games.' },
            { name: 'Counter of imagined items', body: 'Counts items that cannot be seen, using fingers or mental images. Help: screened collections, part-whole talk.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The diagnostic value', text: 'A child who recites to twenty but cannot give you seven objects is at a precise, nameable point, and the next activity follows from it. “Is weak at number” generates nothing; “is a reciter, not yet a corresponder” generates tomorrow’s task.' },
      ],
    },
    {
      id: 'others',
      title: 'Other well-developed trajectories',
      blocks: [
        {
          t: 'table',
          head: ['Domain', 'Rough progression', 'Common sticking point'],
          rows: [
            ['Addition and subtraction strategies', 'Count all → count on from first → count on from larger → derived facts → known facts', 'Children stuck on counting all need strategy teaching, not more practice'],
            ['Shape', 'Match by appearance → name common shapes → identify by properties → class inclusion', 'Prototypes: an equilateral triangle is a triangle, a long thin one “is not”'],
            ['Length measurement', 'Direct comparison → indirect with a third object → repeated units with gaps → iterating a unit → using a ruler meaningfully', 'Starting a ruler measurement at 1 rather than 0'],
            ['Composition of number', 'No part-whole → sees 5 as 5 → can split 5 into 4 and 1 → knows all pairs → uses them flexibly', 'Number bonds memorised without part-whole understanding'],
            ['Spatial structuring (arrays)', 'Counts all squares one by one → rows and columns seen → multiplicative structure', 'Area as a formula with no array underneath'],
          ],
        },
      ],
    },
    {
      id: 'using',
      title: 'Using trajectories in planning',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Assess with tasks, not tests', body: 'Short one-to-one tasks that reveal the strategy: watch what the child does, not just whether the answer is right.' },
            { title: '2. Locate the level', body: 'Name it, for the child’s record and for the next teacher. Two children with the same score can be at different levels.' },
            { title: '3. Teach at the next level up', body: 'Not the level above that. A counter-on is not ready for derived facts; pushing produces memorisation without structure.' },
            { title: '4. Watch the strategy change', body: 'Progress shows as a change in method — fingers disappearing, counting on replacing counting all — before it shows in scores.' },
            { title: '5. Revisit across contexts', body: 'A level reached with counters is not yet a level reached with pictures, or with a word problem.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Use the progression to interpret errors as positions rather than mistakes.',
            'Keep a simple class record of levels, updated termly.',
            'Share the language with teaching assistants so support targets the right step.',
            'Expect uneven profiles: strong counting and weak shape is normal.',
          ],
          dont: [
            'Treat the progression as a curriculum to be marched through at a fixed pace.',
            'Convert it into a tracking grid for reporting; it will stop being used for teaching.',
            'Assume a trajectory exists for every subject — most are in early mathematics and science for good reason.',
            'Hold a child at a level because the written recording is untidy; the strategy is the evidence.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'Where the idea came from and where it is going', text: 'Trajectories grew out of research in cognitive development and mathematics education, and are the backbone of Building Blocks and of several national early-years frameworks. Learning progressions in science — for energy, matter and evolution — are the same idea applied to a harder domain, and are less settled.' },
      ],
    },
  ],
  sources: [
    'Clements, D. H. & Sarama, J. (2021). Learning and Teaching Early Math: The Learning Trajectories Approach, 3rd edition.',
    'Sarama, J. & Clements, D. H. (2009). Early Childhood Mathematics Education Research.',
    'Confrey, J. et al. (2014). Learning trajectories: a framework for connecting standards with curriculum.',
    'Frye, D. et al. (2013). Teaching math to young children. IES Practice Guide.',
  ],
  related: ['teaching/subjects/maths', 'teaching/taxonomies/van-hiele', 'teaching/differentiation/pre-assessment', 'teaching/taxonomies/instructional-hierarchy'],
}

export default guide
