import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'The conversation with a parent is the part of behaviour work teachers are least trained for and most anxious about. The good news is that it is highly scriptable: the structure that works is the same whether the news is small or serious, and most of the difficulty comes from the first thirty seconds and from what was or was not said weeks earlier.',
  nutshell: [
    'Make the **first contact positive**, before you ever need to ring with a problem.',
    'Structure: **thank, state the facts, name the impact, ask, agree an action, confirm in writing**.',
    'Describe **behaviour and evidence**, never character or diagnosis. “He has ADHD” is not yours to say; “he left his seat eleven times” is.',
    'Expect the three defences — **denial, deflection and counter-attack** — and have one line for each.',
    'End every conversation with **who does what by when**, and send it in two sentences the same day.',
  ],
  sections: [
    {
      id: 'before',
      title: 'Before the difficult call',
      blocks: [
        {
          t: 'checklist',
          items: [
            'There has been at least one positive contact already this year.',
            'I have the facts: dates, times, what was said and done, what has been tried.',
            'I know what the school system says happens next, and I will not promise otherwise.',
            'I know what I am asking the parent to do — specific and achievable.',
            'I have checked whether anything is known about home circumstances or SEN.',
            'I have ten uninterrupted minutes and somewhere private.',
            'I know who to pass it to if it escalates, and I will not improvise.',
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The positive call is an investment', text: 'Two minutes early in the term — “I wanted to tell you he contributed well in science today” — changes the whole character of any later call. Parents who have only ever heard from the school with bad news hear the next call as an attack.' },
      ],
    },
    {
      id: 'structure',
      title: 'The structure',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Open warmly and say why you are calling', body: '“Thanks for taking my call — it is about this morning’s maths lesson. Is now a good time?”' },
            { title: '2. State the facts, briefly and neutrally', body: 'What happened, when, what was said. No adjectives. Then stop talking.' },
            { title: '3. Name the impact', body: '“The lesson stopped for about five minutes and two other students were upset.” This is what makes it matter without making it personal.' },
            { title: '4. Ask', body: '“What do you think is going on?” Genuinely listen; parents often know the cause and are rarely asked.' },
            { title: '5. Agree the action', body: 'Yours and theirs. One thing each. “I’ll move him next to Dan and check in Friday. Could you ask him tonight what the plan is for next lesson?”' },
            { title: '6. Confirm in writing', body: 'Two sentences by email the same day: what happened, what was agreed. This prevents almost every later dispute.' },
          ],
        },
        {
          t: 'example',
          title: 'A call that goes well',
          lines: [
            { label: 'Teacher', text: '“Thanks for picking up. I wanted to speak to you directly rather than send a letter. In period three, Sam refused to move seats and swore when I asked a second time. He then left the room before I had finished speaking.”' },
            { label: 'Parent', text: '“That doesn’t sound like him.”' },
            { label: 'Teacher', text: '“That’s partly why I’m calling — it isn’t like him in my lessons either, which is why I’d rather understand it than just issue a detention.”' },
            { label: 'Parent', text: '“He’s had a bad week. His gran is in hospital.”' },
            { label: 'Teacher', text: '“Thank you for telling me, that helps a lot. The detention still stands because of the language, and I’ll tell him why. What I’d like to do as well is give him a card he can show me if he needs five minutes out. Would that work?”' },
            { label: 'Close', text: '“I’ll email you both of those now, and I’ll ring you on Friday either way.”' },
          ],
        },
      ],
    },
    {
      id: 'hard',
      title: 'When it gets difficult',
      blocks: [
        {
          t: 'table',
          head: ['They say', 'Do not', 'Say'],
          rows: [
            ['“He says you pick on him.”', 'Defend yourself at length', '“I understand it can feel like that. Let me tell you exactly what happened, and then I’d like to hear his version too.”'],
            ['“The other boy started it.”', 'Argue about fault', '“I’m dealing with that separately. What I need to talk about is the part your son chose.”'],
            ['“You just can’t control your class.”', 'Match the tone', '“I can see you’re angry. I want the same thing you do, which is for him to get the lesson. Can we focus on Thursday?”'],
            ['“I’ll take it to the head.”', 'Dissuade them', '“That’s your right, and here’s how to do it. In the meantime, this is what I’m putting in place.”'],
            ['Shouting or abuse', 'Continue', '“I’m going to end the call now. I’ll email you to arrange a meeting with my head of department.” Then do it, and record it.'],
            ['Silence, no engagement', 'Fill it', 'Ask an open question and wait. Then: “Would it be easier to meet in person?”'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Two lines never to cross', text: 'Do not speculate about diagnoses, and do not discuss other children by name. Both are outside your role, both can be challenged formally, and both can be avoided by describing only what you saw in your lesson.' },
      ],
    },
    {
      id: 'partnership',
      title: 'Beyond the difficult call',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'What the evidence favours', body: 'Specific, actionable messages about learning beat general exhortations. Programmes that give parents one concrete thing to do — a reading routine, a conversation prompt — outperform those that ask them to be more involved.' },
            { title: 'Text messages', body: 'Trials of simple texts about upcoming tests, attendance and missing homework show small but consistent effects at very low cost.' },
            { title: 'Barriers to notice', body: 'Shift work, language, their own school experience, and the assumption that the school only calls to complain. Design around these rather than reading them as apathy.' },
            { title: 'Parents evening', body: 'Five minutes: one strength with evidence, one priority with a specific action, one question. Write the three down before each slot.' },
            { title: 'Interpreters', body: 'Use the service rather than the child. A student translating a conversation about their own behaviour is placed in an impossible position.' },
            { title: 'Record keeping', body: 'Date, time, who, what was agreed. Brief, factual, and written as if it may one day be read back to you — because occasionally it is.' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Education Endowment Foundation (2018). Working with parents to support children’s learning: guidance report.',
    'Kraft, M. A. & Dougherty, S. M. (2013). The effect of teacher–family communication on student engagement. Journal of Research on Educational Effectiveness.',
    'Rogers, B. (2015). Classroom Behaviour, 4th edition. Sage.',
    'Goodall, J. & Vorhaus, J. (2011). Review of best practice in parental engagement. Department for Education (England).',
  ],
  related: ['teaching/classroom-management/escalation-and-consequences', 'teaching/classroom-management/restorative-practices', 'teaching/guides/classroom/families', 'teaching/special-education/foundations/plans'],
}

export default guide
