import type { Episode, Topic } from './types'

/**
 * The non-academic strand: character and citizenship episodes, grouped by
 * topic. A lesson with a `load` is playable; one without is planned, and shows
 * as such rather than being hidden, so the shape of the programme is visible.
 */

const ep = (path: () => Promise<{ default: Episode }>) => () => path().then((m) => m.default)

export const TOPICS: Topic[] = [
  {
    id: 'standing-up',
    title: 'Standing up',
    blurb: 'Bystander and upstander: what it costs to speak, what it costs not to, and what repair actually involves.',
    glyph: '◉',
    tone: 'rose',
    lessons: [
      { id: 'who-is-watching', title: 'Who’s watching', blurb: 'A bag goes across the void deck as a joke. Three people see it, and each of them chooses.', minutes: 25, load: ep(() => import('./episodes/who-is-watching')) },
      { id: 'just-a-joke', title: 'It was just a joke', blurb: 'A nickname that lands badly, and the problem of saying something to a friend with more standing than you.', minutes: 25, load: ep(() => import('./episodes/just-a-joke')) },
      { id: 'the-group-chat', title: 'The group chat', blurb: 'A message you could forward. Forwarding costs nothing now and arrives again three scenes later.', minutes: 25, load: ep(() => import('./episodes/the-group-chat')) },
      { id: 'telling-isnt-tattling', title: 'Telling isn’t tattling', blurb: 'Handle it, ask for help, or tell an adult now: four situations and the cost of getting the level wrong.', minutes: 20, load: ep(() => import('./episodes/telling-isnt-tattling')) },
      { id: 'afterwards', title: 'Afterwards', blurb: 'The repair conversation. The only episode without a choice: everyone practises what to say.', minutes: 20, load: ep(() => import('./episodes/afterwards')) },
    ],
  },
  {
    id: 'money-choices',
    title: 'Money choices',
    blurb: 'Needs and wants, saving and spending, and the first honest conversation about why some people have more.',
    glyph: '◐',
    tone: 'gold',
    lessons: [
      { id: 'canteen-budget', title: 'Canteen budget', blurb: '$1.50, a real menu, and a friend who forgot their money. Hunger at two o’clock is part of the lesson.', minutes: 25, load: ep(() => import('./episodes/canteen-budget')) },
      { id: 'save-or-spend', title: 'Save or spend now', blurb: 'The small thing today or the big thing in four weeks, with the weeks actually passing.', minutes: 25, load: ep(() => import('./episodes/save-or-spend')) },
      { id: 'needs-or-wants', title: 'Needs or wants', blurb: 'Sort them, then defend the disputed one: an umbrella, a birthday present, a pair of shoes that fit.', minutes: 20, load: ep(() => import('./episodes/needs-or-wants')) },
      { id: 'forty-cents-short', title: 'Forty cents short', blurb: 'Buying for three people with not quite enough. Someone goes without, and you decide who.', minutes: 25, load: ep(() => import('./episodes/forty-cents-short')) },
      { id: 'where-money-comes-from', title: 'Where money comes from', blurb: 'Work, gifts, allowance — and why classmates have different amounts through no decision of their own.', minutes: 20, load: ep(() => import('./episodes/where-money-comes-from')) },
    ],
  },
  {
    id: 'cyber-wellness',
    title: 'Screens and strangers',
    blurb: 'Time, privacy, sharing other people’s things, and knowing when to put it down.',
    glyph: '◇',
    tone: 'sky',
    lessons: [
      { id: 'one-more-episode', title: 'One more episode', blurb: 'A time budget drawn as a bar that empties, and what does not get done because of it.', minutes: 20, load: ep(() => import('./episodes/one-more-episode')) },
      { id: 'who-is-this', title: 'Who is this?', blurb: 'A friendly stranger in a game asks three questions. Every answer is repeated back later.', minutes: 25, load: ep(() => import('./episodes/who-is-this')) },
      { id: 'is-it-yours-to-share', title: 'Is it yours to share?', blurb: 'A photo of a friend, and the fact that you cannot get it back.', minutes: 25, load: ep(() => import('./episodes/is-it-yours-to-share')) },
      { id: 'is-it-true', title: 'Is it true?', blurb: 'Two versions of the same story and the question of what would settle it.', minutes: 20, load: ep(() => import('./episodes/is-it-true')) },
      { id: 'when-to-stop', title: 'When to put it down', blurb: 'Noticing the feeling that it has gone too far, and practising the line that gets you out.', minutes: 20, load: ep(() => import('./episodes/when-to-stop')) },
    ],
  },
  {
    id: 'honesty-and-repair',
    title: 'Honesty and repair',
    blurb: 'Mistakes, the truth, half the truth, and what putting it right costs.',
    glyph: '◆',
    tone: 'teal',
    lessons: [
      { id: 'the-broken-thing', title: 'The broken thing', blurb: 'You did it and nobody saw. The longest path is the one where somebody else is blamed.', minutes: 25, load: ep(() => import('./episodes/the-broken-thing')) },
      { id: 'the-found-wallet', title: 'The found wallet', blurb: 'At the bus stop, with money in it. The consequence plays from the other side.', minutes: 20, load: ep(() => import('./episodes/the-found-wallet')) },
      { id: 'copying', title: 'Copying', blurb: 'A friend asks for your answers before the test. Both paths cost something, which is the point.', minutes: 25, load: ep(() => import('./episodes/copying')) },
      { id: 'half-the-truth', title: 'Half the truth', blurb: 'A story that is technically accurate and leaves out the part that matters.', minutes: 20, load: ep(() => import('./episodes/half-the-truth')) },
      { id: 'putting-it-right', title: 'Putting it right', blurb: 'Beyond sorry: the apology, the action and the time it takes.', minutes: 20, load: ep(() => import('./episodes/putting-it-right')) },
    ],
  },
  {
    id: 'care-and-belonging',
    title: 'Care and belonging',
    blurb: 'Inclusion, difference, looking after a place, and kindness that costs something.',
    glyph: '◈',
    tone: 'violet',
    lessons: [
      { id: 'the-new-child', title: 'The new child', blurb: 'Nobody shares their language yet. Include without translating.', minutes: 25, load: ep(() => import('./episodes/the-new-child')) },
      { id: 'choosing-teams', title: 'Choosing teams', blurb: 'You are picked last. Then it replays from the other side.', minutes: 20, load: ep(() => import('./episodes/choosing-teams')) },
      { id: 'different-kinds-of-hard', title: 'Different kinds of hard', blurb: 'More time, quiet, a break: what helps and what humiliates, which are easy to confuse.', minutes: 25, load: ep(() => import('./episodes/different-kinds-of-hard')) },
      { id: 'looking-after-a-place', title: 'Looking after a place', blurb: 'Small neglects, accumulating visibly across one week.', minutes: 20, load: ep(() => import('./episodes/looking-after-a-place')) },
      { id: 'kindness-that-costs', title: 'Kindness that costs something', blurb: 'The version that requires giving up time, status, or being right.', minutes: 25, load: ep(() => import('./episodes/kindness-that-costs')) },
    ],
  },
]

export const topicOf = (id: string) => TOPICS.find((t) => t.id === id)
export const lessonOf = (topic: Topic, id: string) => topic.lessons.find((l) => l.id === id)
export const countReady = (t: Topic) => t.lessons.filter((l) => l.load).length
