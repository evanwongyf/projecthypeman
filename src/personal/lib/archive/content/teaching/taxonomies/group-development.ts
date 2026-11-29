import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Tuckman’s forming, storming, norming, performing is the most quoted model in education and training, and one of the least examined. It is useful as a vocabulary for what happens to groups over time, and it is weak as a prediction. Knowing both halves is what makes it usable — in class group work, in a department team, and in any training room.',
  nutshell: [
    'Five stages: **forming, storming, norming, performing, adjourning** (added in 1977).',
    'The evidence base is **thin**: Tuckman’s 1965 paper was a literature review of around fifty mostly therapy-group studies, not an experiment.',
    'Groups do **not reliably move through the stages in order**, and many never storm at all.',
    'What is useful: it predicts that **conflict is normal and early**, that **norms must be explicit**, and that **ending matters**.',
    'For classroom group work, the practical version is: **assign roles, make norms explicit, expect the wobble, and build in a close**.',
  ],
  sections: [
    {
      id: 'stages',
      title: 'The stages, and what to do in each',
      blocks: [
        {
          t: 'levels',
          caption: 'Better read as states a group can be in than as a sequence it must follow.',
          items: [
            { name: 'Forming', body: 'Polite, dependent on the leader, unclear about the task. Members test what is acceptable. What helps: clear purpose, clear roles, a short early success, names known.' },
            { name: 'Storming', body: 'Conflict over roles, status, approach and effort. The most likely point of collapse in student groups. What helps: naming it as normal, a decision rule agreed in advance, visible accountability for individuals.' },
            { name: 'Norming', body: 'Working practices settle; the group develops its own standards. What helps: writing the norms down, and checking they are the ones you want rather than the lowest common denominator.' },
            { name: 'Performing', body: 'Focus on the task; roles flex; the group can handle disagreement. What helps: getting out of the way, and raising the challenge.' },
            { name: 'Adjourning', body: 'The group ends. Recognition, reflection and a record of what was learned. Routinely skipped, and it is where transfer happens.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The critique, stated plainly', text: 'Later reviews find groups skipping stages, cycling, or performing without storming, and the model has been criticised as descriptive rather than predictive. Use it as a checklist of what to attend to, not as a timetable of what will happen.' },
      ],
    },
    {
      id: 'classroom',
      title: 'What it means for group work in class',
      blocks: [
        { t: 'p', text: 'Most failed classroom group work fails in the forming stage, before any content is reached: nobody knows what they are doing, one person takes over, two disengage, and the teacher concludes that group work does not work. The fix is structural and takes about five minutes.' },
        {
          t: 'steps',
          items: [
            { title: '1. Assign the roles', body: 'Chair, scribe, timekeeper, reporter, challenger. Written on a card on the table. Students do not negotiate roles well, and asking them to costs the lesson.' },
            { title: '2. Give the group a product and a deadline', body: 'Something that must exist at a stated time. Vague tasks produce vague groups.' },
            { title: '3. Make individual accountability visible', body: 'Each member produces something identifiable, or any member can be asked to report. This is the element Johnson and Johnson identify as most often missing.' },
            { title: '4. State the norms', body: 'Three rules, displayed: everyone contributes, reasons are given, disagreement is about the idea. The exploratory talk ground rules do this well.' },
            { title: '5. Expect the wobble and intervene briefly', body: 'When a group stalls, ask one question — “what have you agreed so far?” — and move away.' },
            { title: '6. Close it properly', body: 'A reflection on process as well as product: what worked in how we worked, and what we would change.' },
          ],
        },
      ],
    },
    {
      id: 'adults',
      title: 'Teams of adults',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Psychological safety', body: 'Edmondson’s research, and Google’s Project Aristotle, point to psychological safety — the shared belief that you can speak up without humiliation — as the strongest predictor of team effectiveness. A stronger finding than the stage model.' },
            { title: 'Storming in a department', body: 'Disagreement about method among colleagues is not dysfunction; its absence often means disengagement or fear. The leader’s job is to make the disagreement safe and productive.' },
            { title: 'Norms beat intentions', body: 'What a team tolerates becomes its standard: a meeting that starts late, a deadline that slips. Norms are set by what happens, not by what was agreed.' },
            { title: 'New members reset the group', body: 'Adding a person returns a team partly to forming. Expect it, and re-establish norms explicitly rather than assuming they transmit.' },
            { title: 'Adjourning matters', body: 'Projects that end without recognition or review teach people that their work disappears. Five minutes of closing is cheap.' },
            { title: 'Lesson study as a model', body: 'A structured, low-threat way for a team to make practice public: roles, a protocol and a focus on the plan rather than the person.' },
          ],
        },
        { t: 'quote', text: 'Groups do not become effective by spending time together. They become effective when the roles, the norms and the accountability are explicit.', by: 'The practical summary' },
      ],
    },
  ],
  sources: [
    'Tuckman, B. W. (1965). Developmental sequence in small groups. Psychological Bulletin, 63(6).',
    'Tuckman, B. W. & Jensen, M. A. C. (1977). Stages of small group development revisited.',
    'Johnson, D. W. & Johnson, R. T. (2009). An educational psychology success story: social interdependence theory and cooperative learning.',
    'Edmondson, A. (1999). Psychological safety and learning behavior in work teams. Administrative Science Quarterly.',
  ],
  related: ['teaching/techniques/active-learning/cooperative', 'teaching/taxonomies/talk-types', 'teaching/case-studies/lesson-study-japan', 'teaching/taxonomies/stages-of-concern'],
}

export default guide
