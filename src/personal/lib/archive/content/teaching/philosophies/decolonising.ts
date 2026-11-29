import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Decolonising the curriculum is both a serious intellectual project and a contested political slogan, and the two are often discussed as if they were the same thing. The serious version asks a question every curriculum designer has to answer anyway: on what grounds was this content selected, whose knowledge counts as knowledge, and what does the selection teach students about the world beyond its explicit content.',
  nutshell: [
    'The core claim: curricula carry the **assumptions of the societies that built them**, including colonial ones, in what they include, omit and treat as universal.',
    'Three distinguishable projects: **adding missing content**, **changing whose knowledge counts**, and **changing how knowledge is validated**.',
    'It is **not** simply adding figures from underrepresented groups, though that is often where it starts, and not removing canonical works.',
    'The sharpest version comes from **South Africa (Rhodes Must Fall, 2015)** and from **Indigenous education** movements, not from debates about reading lists.',
    'The best classroom response is **better justified curriculum choices**, made explicit to students, rather than either defensiveness or tokenism.',
  ],
  sections: [
    {
      id: 'claims',
      title: 'What is being claimed',
      blocks: [
        {
          t: 'levels',
          caption: 'Three levels, increasingly demanding. Most school practice operates at the first; most academic argument is about the third.',
          items: [
            { name: '1. Representation', body: 'Who appears: authors, scientists, historical actors, examples, images. The easiest to do, the easiest to do badly, and still worth doing.' },
            { name: '2. Perspective', body: 'Whose point of view organises the story: empire as adventure or as conquest; development as aid or as extraction; a scientific discovery as individual genius or as accumulated and appropriated knowledge.' },
            { name: '3. Epistemology', body: 'What counts as knowledge at all: written over oral, experiment over practice, individual authorship over collective tradition. The deepest claim and the most contested.' },
          ],
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Rhodes Must Fall', body: 'Began at the University of Cape Town in 2015 over a statue and became a movement about curriculum, staffing and institutional culture across South Africa and beyond.' },
            { title: 'Indigenous education', body: 'Māori kaupapa, First Nations and Aboriginal pedagogies: place, elders, story and relationship as structures of knowledge rather than as content.' },
            { title: 'Postcolonial scholarship', body: 'Said on how the East was written; Spivak on who is permitted to speak; Ngũgĩ on language and the mind.' },
            { title: 'The science case', body: 'Histories of mathematics and medicine that omit non-European sources, and the ethics of specimens, data and attribution.' },
          ],
        },
      ],
    },
    {
      id: 'objections',
      title: 'The objections, stated properly',
      blocks: [
        {
          t: 'table',
          head: ['Objection', 'Weight', 'Reasonable response'],
          rows: [
            ['It replaces quality with identity', 'Serious if selection becomes only demographic', 'Select on quality and significance, and ask honestly why the previous list had the composition it did'],
            ['It is presentism: judging the past by today’s values', 'Real risk in history teaching', 'Teach contested interpretation rather than substituting one verdict for another'],
            ['Knowledge is universal; mathematics has no nationality', 'Largely true of content, less true of what is taught about its history and of examples used', 'Keep the mathematics; fix the history and the examples'],
            ['It is politically motivated', 'So is every curriculum, including the existing one', 'Make the grounds of selection explicit either way'],
            ['Students need the canon to access power', 'Strong, and made forcefully by critics of exclusion too', 'Teach the canon and its context; access and critique are not alternatives'],
            ['It is tokenism in practice', 'Often fair', 'Judge changes by whether they alter what students can think with, not by the count of names'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The failure mode on both sides', text: 'One side adds a poster in October and declares the curriculum decolonised. The other refuses to examine selection at all and calls that neutrality. Neither position survives the simple question: why these texts, these examples, this story, and not others?' },
      ],
    },
    {
      id: 'practice',
      title: 'Doing it in a department',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Audit what is actually taught', body: 'Texts, examples, images, named people, case studies, historical periods. Count them. Most departments are surprised by their own list.' },
            { title: '2. Ask why each item is there', body: 'Powerful knowledge, examination requirement, tradition, availability of resources, or nobody remembers. The last two are the easiest to change.' },
            { title: '3. Look for omissions that change meaning', body: 'Not “is anyone missing” but “does leaving this out make the story wrong?” Industrialisation without slavery and empire is an inaccurate account, not an incomplete one.' },
            { title: '4. Add perspective, not just names', body: 'A source from the other side, a historiographical disagreement, a second account of the same discovery.' },
            { title: '5. Keep the rigour', body: 'New material has to be as well taught, well sourced and well assessed as what it joins, or it signals to students that it is decorative.' },
            { title: '6. Tell students what you did', body: 'Curriculum choices made visible teach more about knowledge than any single text does.' },
          ],
        },
        {
          t: 'checklist',
          items: [
            'Can every student see themselves somewhere in the curriculum — not only in the unit about their group?',
            'Does any unit present a contested interpretation as settled fact?',
            'Are non-European contributions taught as contributions, or as context before the real content?',
            'Is language diversity treated as an asset or as a deficit?',
            'Do assessment materials use examples from a narrow social world?',
            'Would a historian, scientist or writer in the field recognise this as a fair account of their subject?',
          ],
        },
      ],
    },
  ],
  sources: [
    'Ngũgĩ wa Thiong’o (1986). Decolonising the Mind.',
    'Said, E. (1978). Orientalism.',
    'Bhambra, G. K., Gebrial, D. & Nişancıoğlu, K. (eds.) (2018). Decolonising the University.',
    'Young, M. (2008). Bringing Knowledge Back In — the powerful knowledge argument that much of the debate contends with.',
  ],
  related: ['teaching/philosophies/ubuntu-and-indigenous', 'teaching/guides/classroom/culturally-responsive', 'teaching/concepts/curriculum-models', 'teaching/philosophies/critical-pedagogy'],
}

export default guide
