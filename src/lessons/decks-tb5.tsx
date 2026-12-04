import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Sprite } from './pixel'
import { SpriteRow } from './kit'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AmPm, AskAbout, Cash, CashRow, ClockFace, CompareMoney, CountMoney, Duration, GroupInto, GroupsView, PayExact, ReadClock, SetClock, ShareOut, Shop, hm, money } from './b1b'

/**
 * Primary Mathematics Textbook 1B, chapters 13 to 15: Division, Time and
 * Money. The book's maths and numbers; our own people, things and stories.
 */

const row = (children: ReactNode) => (
  <div
    style={{
      display: 'flex',
      gap: '1em',
      alignItems: 'center',
      flexWrap: 'wrap',
      justifyContent: 'center',
    }}
  >
    {children}
  </div>
)
const eq = (text: string) => <div className="lx-eq">{text}</div>

export const TB_CHAPTERS_5: Chapter[] = [
  chapter(
    13,
    'Division',
    'pp. 76–91',
    [
      ['opener', 'Chapter Opener', 'pp. 76–77'],
      ['share', 'Equal Sharing', 'pp. 78–81'],
      ['group', 'Equal Grouping', 'pp. 82–85'],
      ['stories', 'Division Stories', 'p. 86'],
      ['word', 'Solving Division Word Problems', 'pp. 87–88'],
      ['around', 'Mathematics Around Us', 'p. 89'],
      ['think', 'Thinking Aloud', 'p. 90'],
      ['learnt', 'What Have I Learnt?', 'p. 91'],
    ],
    '1B',
  ),
  chapter(
    14,
    'Time',
    'pp. 92–109',
    [
      ['opener', 'Chapter Opener', 'pp. 92–93'],
      ['five', 'Telling Time to 5 Minutes', 'pp. 94–97'],
      ['ampm', 'Telling Time Using am and pm', 'pp. 98–101'],
      ['hour', 'One Hour and Half an Hour', 'pp. 102–105'],
      ['around', 'Mathematics Around Us', 'p. 106'],
      ['think', 'Thinking Aloud', 'pp. 107–108'],
      ['learnt', 'What Have I Learnt?', 'p. 109'],
    ],
    '1B',
  ),
  chapter(
    15,
    'Money',
    'pp. 110–125',
    [
      ['opener', 'Chapter Opener', 'pp. 110–111'],
      ['count', 'Counting Coins and Notes', 'pp. 112–114'],
      ['exchange', 'Exchanging Money', 'pp. 115–116'],
      ['compare', 'Comparing Amounts of Money', 'pp. 117–119'],
      ['addsub', 'Adding and Subtracting Money', 'pp. 120–122'],
      ['around', 'Mathematics Around Us', 'p. 123'],
      ['think', 'Thinking Aloud', 'p. 124'],
      ['learnt', 'What Have I Learnt?', 'p. 125'],
    ],
    '1B',
  ),
]

const [C13, C14, C15] = TB_CHAPTERS_5

// ===========================================================================
// Chapter 13: Division (TB 1B pp. 76–91)
// ===========================================================================

const c13: Deck[] = [
  section(
    C13,
    'opener',
    'Share 15 dumplings equally among 3 friends. 16 marbles, 8 in a jar: how many jars?',
    { scene: 'kitchen', sprites: ['dumpling', 'dumpling', 'marble'] },
    [
      s('share', 'Sharing equally', 'TB 1B pp. 76–77', () => (
        <Story
          scene="kitchen"
          cast={[
            { who: 'jessie', x: 16 },
            { who: 'ravi', x: 78, flip: true },
          ]}
          lines={[
            {
              who: 'jessie',
              text: 'Let’s share *15* dumplings *equally* among *3* friends.',
              show: <SpriteRow name="dumpling" n={15} size={1.8} wrap />,
            },
            {
              who: 'ravi',
              text: 'There are *16* marbles. I put *8* marbles in each jar. I need *2* jars.',
              show: <GroupsView groups={2} each={8} sprite="marble" holder="jar" size={1.4} />,
            },
            {
              who: 'jessie',
              text: 'What other division stories can you make?',
            },
          ]}
        />
      )),
    ],
    10,
  ),
  section(C13, 'share', 'To share equally means each gets the same number.', { scene: 'kitchen', sprites: ['dumpling', 'jessie'] }, [
    s('15', 'Share 15 among 3', 'TB 1B pp. 78–79', () => <ShareOut total={15} groups={3} sprite="dumpling" />, ['One for you, one for you, one for you … 3 groups of 5 = 15. Each friend gets 5.']),
    s('12-2', 'Share 12 into 2 groups', 'TB 1B p. 80', () => <ShareOut total={12} groups={2} sprite="popsicle" who="tub" />, ['2 groups of 6 = 12.']),
    s('12-3', 'Share 12 into 3 groups', 'TB 1B p. 80', () => <ShareOut total={12} groups={3} sprite="popsicle" who="tub" />, ['3 groups of 4 = 12.'], ['Can you put the 12 popsicles in 4, 5 or 6 groups equally?']),
    s('12-more', 'More: 4, 5 or 6 groups?', 'TB 1B p. 80 · more', () => (
      <AskAbout
        tag="share equally"
        scene="kitchen"
        intro="12 popsicles."
        visual={<SpriteRow name="popsicle" n={12} size={2.2} wrap />}
        qs={[
          {
            ask: 'Can 12 be shared equally into 4 groups?',
            options: ['yes, 3 each', 'no'],
            answer: 'yes, 3 each',
          },
          {
            ask: 'Into 5 groups?',
            options: ['yes, 2 each', 'no, 2 are left over'],
            answer: 'no, 2 are left over',
          },
          {
            ask: 'Into 6 groups?',
            options: ['yes, 2 each', 'no'],
            answer: 'yes, 2 each',
          },
        ]}
      />
    )),
  ]),
  section(C13, 'group', 'Put the same number in each group: how many groups?', { scene: 'kitchen', sprites: ['dumpling', 'acorn'] }, [
    s(
      '15-3',
      'Steamers of 3',
      'TB 1B pp. 82–83',
      () => (
        <GroupInto
          total={15}
          size={3}
          sprite="dumpling"
          holder="steamer"
          story={
            <>
              Zhiwei puts 3 dumplings in each steamer. <b>How many steamers does he need for 15 dumplings?</b>
            </>
          }
        />
      ),
      ['5 groups of 3 = 15. Zhiwei needs 5 steamers.'],
    ),
    s('20-4', 'Jars of 4', 'TB 1B p. 84', () => <GroupInto total={20} size={4} sprite="acorn" holder="jar" />, ['5 groups of 4 = 20.'], ['Can you put 20 acorns into groups of 3, 5 or 6?']),
  ]),
  section(C13, 'stories', 'Make as many division stories as you can.', { scene: 'class', sprites: ['paintbrush', 'stamp'] }, [
    s('stories', 'Division stories', 'TB 1B p. 86', () => (
      <AskAbout
        tag="division stories"
        scene="class"
        intro="Make as many division stories as you can."
        visual={row(
          <>
            <SpriteRow name="paintbrush" n={12} size={1.6} wrap />
            <SpriteRow name="stamp" n={10} size={1.6} wrap />
          </>,
        )}
        qs={[
          {
            ask: 'Share 12 paintbrushes equally into 3 jars. How many in each jar?',
            options: [3, 4, 6],
            answer: 4,
          },
          {
            ask: 'Put 10 stamps on cards, 2 on each card. How many cards?',
            options: [5, 2, 8],
            answer: 5,
          },
          {
            ask: 'Share 12 paintbrushes between 2 children. How many each?',
            options: [6, 10, 4],
            answer: 6,
          },
        ]}
      />
    )),
  ]),
  section(C13, 'word', 'Share or group, then answer the question.', { scene: 'kitchen', sprites: ['pretzel', 'marble'] }, [
    s('pretzels', 'Sharing pretzels', 'TB 1B p. 87', () => (
      <ShareOut
        total={16}
        groups={4}
        sprite="pretzel"
        who="child"
        story={
          <>
            Mrs Goh bakes 16 pretzels. She gives them equally to 4 children. <b>How many pretzels does each child get?</b>
          </>
        }
      />
    )),
    s(
      'marbles',
      'Marbles in jars',
      'TB 1B p. 87',
      () => (
        <ShareOut
          total={10}
          groups={2}
          sprite="marble"
          who="jar"
          story={
            <>
              Ivy has 10 marbles. She puts an equal number in 2 jars. <b>How many marbles are in each jar?</b>
            </>
          }
        />
      ),
      ['There are 5 marbles in each jar.'],
    ),
    s('fans', 'Feather fans', 'TB 1B p. 88', () => (
      <GroupInto
        total={12}
        size={3}
        sprite="feather"
        holder="fan"
        story={
          <>
            Faris has 12 feathers. He uses 3 feathers to make a fan. <b>How many fans does he make?</b>
          </>
        }
      />
    )),
    s(
      'tins',
      'Pretzel tins',
      'TB 1B p. 88',
      () => (
        <GroupInto
          total={14}
          size={7}
          sprite="pretzel"
          holder="tin"
          story={
            <>
              Yuna has 14 pretzels. She puts 7 pretzels in each tin. <b>How many tins does she need?</b>
            </>
          }
        />
      ),
      ['She needs 2 tins.'],
    ),
  ]),
  section(C13, 'around', 'A dumpling set of 12 shared by families of 2, 3 and 4.', { scene: 'kitchen', sprites: ['dumpling', 'dumpling'] }, [
    s('families', 'The dumpling set', 'TB 1B p. 89', () => (
      <AskAbout
        tag="mathematics around us"
        scene="kitchen"
        intro="A stall sells 3 steamers of 4 dumplings as a set. Each family shares the set equally."
        visual={<GroupsView groups={3} each={4} sprite="dumpling" holder="steamer" size={1.6} />}
        qs={[
          {
            ask: 'Mr and Mrs Goh share the set. How many does each get?',
            options: [4, 6, 12],
            answer: 6,
          },
          {
            ask: 'Mr and Mrs Rahman and their son share it. How many each?',
            options: [3, 4, 6],
            answer: 4,
          },
          {
            ask: 'Auntie Ong’s family of 4 shares it. How many each?',
            options: [3, 4, 2],
            answer: 3,
          },
        ]}
      />
    )),
  ]),
  section(C13, 'think', 'Can 16 stamps go equally into 3 albums? Whose way is right?', { scene: 'class', sprites: ['stamp', 'stamp'] }, [
    s('albums', 'Do you agree with Leo?', 'TB 1B p. 90', () => (
      <ClaimVote
        prompt={
          <>
            Leo says: <b>“I can stick 16 stamps equally into 3 albums.”</b> Do you agree?
          </>
        }
        visual={<SpriteRow name="stamp" n={16} size={1.8} wrap />}
        claims={[
          {
            who: 'jessie',
            text: 'No. 3 groups of 5 is 15, so 1 stamp is left over.',
            right: true,
          },
          { who: 'ravi', text: 'Yes. Each album gets 5.', right: false },
        ]}
        why="16 cannot be shared equally into 3: 3 groups of 5 = 15, with 1 left."
      />
    )),
    s('nets', 'Are the children correct?', 'TB 1B p. 90', () => (
      <ClaimVote
        prompt={
          <>
            Put 20 lemons into nets of 4. <b>How many nets are there?</b>
          </>
        }
        visual={<GroupsView groups={5} each={4} sprite="lemon" holder="jar" size={1.4} />}
        claims={[
          {
            who: 'jessie',
            text: '4 + 4 + 4 + 4 + 4 = 20. There are 5 nets.',
            right: true,
          },
          {
            who: 'ravi',
            text: '4 nets of 5 make 20. There are 4 nets.',
            right: false,
          },
          {
            who: 'bolt',
            text: '5 groups of 4 make 20. There are 5 nets.',
            right: true,
          },
        ]}
        why="Each net holds 4 lemons, so count the groups of 4: there are 5 nets."
      />
    )),
  ]),
  section(C13, 'learnt', 'Equal sharing and equal grouping: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 1B p. 91', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{
          who: 'bolt',
          text: 'Sharing: how many each? Grouping: how many groups?',
        }}
        cards={[
          {
            head: 'equal sharing',
            body: '18 pretzels in 2 groups: 9 in each. 2 groups of 9 = 18.',
            visual: <GroupsView groups={2} each={9} sprite="pretzel" size={1} />,
          },
          {
            head: 'equal grouping',
            body: '12 dumplings in groups of 4: 3 groups. 3 groups of 4 = 12.',
            visual: <GroupsView groups={3} each={4} sprite="dumpling" size={1} />,
          },
        ]}
      />
    )),
    s('review', 'Review', 'TB 1B p. 91 · review', () => (
      <Quiz
        title="review"
        qs={[
          {
            prompt: 'Share 10 equally between 2. How many each?',
            visual: <SpriteRow name="plum" n={10} size={1.8} wrap />,
            options: [4, 5, 8],
            answer: 5,
          },
          {
            prompt: '12 in groups of 3. How many groups?',
            visual: <SpriteRow name="gem" n={12} size={1.8} wrap />,
            options: [3, 4, 9],
            answer: 4,
          },
          {
            prompt: 'Share 9 equally among 3. How many each?',
            visual: <SpriteRow name="kite" n={9} size={1.8} wrap />,
            options: [3, 6, 9],
            answer: 3,
          },
        ]}
      />
    )),
  ]),
]

const c13Tries: Deck[] = [
  letsTry(
    C13,
    1,
    'share',
    '81',
    'Share equally',
    { scene: 'kitchen', sprites: ['jelly', 'pretzel'] },
    [
      s('a', 'Let’s Try 1(a)', 'TB 1B p. 81', () => <ShareOut total={8} groups={2} sprite="jelly" who="child" />),
      s('b', 'Let’s Try 1(b)', 'TB 1B p. 81', () => (
        <ShareOut
          total={10}
          groups={5}
          sprite="pretzel"
          who="jar"
          story={
            <>
              Pack 10 pretzels equally into 5 jars. <b>How many in each jar?</b>
            </>
          }
        />
      )),
    ],
    [s('m1', 'acorns', 'more', () => <ShareOut total={18} groups={3} sprite="acorn" who="friend" />)],
  ),
  letsTry(
    C13,
    2,
    'group',
    '85',
    'Group equally',
    { scene: 'kitchen', sprites: ['acorn', 'dumpling'] },
    [s('a', 'Let’s Try 2(a)', 'TB 1B p. 85', () => <GroupInto total={20} size={5} sprite="acorn" holder="jar" />), s('b', 'Let’s Try 2(b)', 'TB 1B p. 85', () => <GroupInto total={18} size={3} sprite="dumpling" holder="steamer" />)],
    [s('m1', 'gems', 'more', () => <GroupInto total={16} size={2} sprite="gem" holder="tin" />)],
  ),
  letsTry(
    C13,
    3,
    'word',
    '87',
    'Sharing word problem',
    { scene: 'kitchen', sprites: ['popsicle', 'popsicle'] },
    [
      s('a', 'Let’s Try 3', 'TB 1B p. 87', () => (
        <ShareOut
          total={16}
          groups={4}
          sprite="popsicle"
          who="child"
          story={
            <>
              Grandpa buys 16 popsicles. He gives them equally to 4 children. <b>How many does each child get?</b>
            </>
          }
        />
      )),
    ],
    [s('m1', 'plums', 'more', () => <ShareOut total={14} groups={2} sprite="plum" who="child" />)],
  ),
  letsTry(
    C13,
    4,
    'word',
    '88',
    'Grouping word problem',
    { scene: 'class', sprites: ['feather', 'feather'] },
    [
      s('a', 'Let’s Try 4', 'TB 1B p. 88', () => (
        <GroupInto
          total={12}
          size={3}
          sprite="key"
          holder="ring"
          story={
            <>
              Clara has 12 keys. She puts 3 keys on each key ring. <b>How many rings does she need?</b>
            </>
          }
        />
      )),
    ],
    [s('m1', 'marbles', 'more', () => <GroupInto total={20} size={10} sprite="marble" holder="tin" />)],
  ),
]

const c13Tools: Deck[] = [
  tool(C13, 'share', 'Share equally', 'Deal out 12 things among 3.', 'share', 'kitchen', ['dumpling'], () => <ShareOut total={12} groups={3} sprite="dumpling" />),
  tool(C13, 'group', 'Group equally', 'Put 18 things in groups of 3.', 'group', 'kitchen', ['acorn'], () => <GroupInto total={18} size={3} sprite="acorn" holder="jar" />),
]

// ===========================================================================
// Chapter 14: Time (TB 1B pp. 92–109)
// ===========================================================================

const day: [number, number, string][] = [
  [6, 30, 'Faris wakes up.'],
  [7, 15, 'He goes to school.'],
  [10, 0, 'He has recess.'],
  [4, 0, 'He feeds his dog in the afternoon.'],
  [9, 0, 'He goes to bed at night.'],
]

const c14: Deck[] = [
  section(
    C14,
    'opener',
    'Describe Faris’s day with the clock.',
    { scene: 'sky', sprites: ['owl', 'dog'] },
    [
      s('day', 'Faris’s day', 'TB 1B pp. 92–93', () => (
        <Story
          scene="sky"
          cast={[
            { who: 'ravi', x: 16 },
            { who: 'jessie', x: 78, flip: true },
          ]}
          lines={day.map(([h, m, text], i) => ({
            who: i % 2 ? ('jessie' as const) : ('ravi' as const),
            text: `*${hm(h, m)}* ${text}`,
            show: <ClockFace h={h} m={m} size={8} />,
          }))}
        />
      )),
    ],
    10,
  ),
  section(C14, 'five', 'The hour hand and the minute hand. Count the minutes in fives.', { scene: 'class', sprites: ['owl'] }, [
    s('hands', 'The clock face', 'TB 1B pp. 94–95', () => (
      <Teach
        title="We use a clock to tell time"
        scene="sky"
        guide={{
          who: 'pip',
          text: 'The long hand counts the minutes in fives!',
        }}
        cards={[
          {
            head: '9 o’clock',
            body: 'The minute hand points to 12. The hour hand points to 9. 9:00',
            visual: <ClockFace h={9} m={0} size={7} />,
          },
          {
            head: 'half past 9',
            body: '30 minutes after 9 o’clock. 9:30, nine-thirty.',
            visual: <ClockFace h={9} m={30} size={7} />,
          },
          {
            head: '60 minutes',
            body: 'There are 60 minutes in 1 hour: 12 fives.',
            visual: <span className="lx-plate-count">5, 10, 15 … 60</span>,
          },
        ]}
      />
    )),
    s('read', 'What is the time?', 'TB 1B p. 95', () => (
      <ReadClock
        items={[
          { h: 9, m: 0 },
          { h: 9, m: 30 },
          { h: 3, m: 15 },
          { h: 11, m: 45 },
        ]}
      />
    )),
    s('set', 'Set the clock', 'TB 1B pp. 94–97 · more', () => (
      <SetClock
        targets={[
          [8, 0],
          [8, 30],
          [2, 15],
          [5, 45],
          [10, 5],
          [7, 50],
        ]}
      />
    )),
  ]),
  section(C14, 'ampm', 'am is from midnight to noon; pm is from noon to midnight.', { scene: 'sky', sprites: ['owl', 'kite'] }, [
    s('day', 'Morning, afternoon, evening, night', 'TB 1B pp. 98–99', () => (
      <Teach
        title="am and pm"
        scene="sky"
        guide={{ who: 'bolt', text: '12 noon is the middle of the day.' }}
        cards={[
          {
            head: 'am',
            body: '3 am sleeping · 6 am waking up · 9 am lessons',
            visual: <ClockFace h={6} m={0} size={5} />,
          },
          {
            head: '12 noon',
            body: 'lunch time',
            visual: <ClockFace h={12} m={0} size={5} />,
          },
          {
            head: 'pm',
            body: '3 pm homework · 6 pm dinner · 9 pm bedtime',
            visual: <ClockFace h={9} m={0} size={5} />,
          },
        ]}
      />
    )),
    s('sort', 'am or pm?', 'TB 1B p. 99', () => (
      <AmPm
        items={[
          { text: 'Owen wakes up at 7 …', sprite: 'owl', ans: 'am' },
          { text: 'Owen eats dinner at 6 …', sprite: 'dumpling', ans: 'pm' },
          { text: 'Owen has recess at 10 …', sprite: 'pretzel', ans: 'am' },
          { text: 'Owen goes to bed at 9 …', sprite: 'stool', ans: 'pm' },
        ]}
      />
    )),
  ]),
  section(C14, 'hour', '60 minutes is 1 hour (1 h). 30 minutes is half an hour (30 min).', { scene: 'class', sprites: ['dolphin', 'paintbrush'] }, [
    s(
      'violin',
      'One hour',
      'TB 1B p. 102',
      () => (
        <Duration
          items={[
            {
              text: 'Yuna’s violin lesson starts at 10 am and ends at 11 am. How long is it?',
              start: [10, 0],
              end: [11, 0],
              ampm: 'am',
            },
          ]}
        />
      ),
      ['60 minutes or 1 hour after 10 am is 11 am.'],
      ['What other activities last 1 hour?'],
    ),
    s(
      'homework',
      'Half an hour',
      'TB 1B p. 103',
      () => (
        <Duration
          items={[
            {
              text: 'Arjun starts his homework at 4 pm and finishes at 4:30 pm. How long does he take?',
              start: [4, 0],
              end: [4, 30],
              ampm: 'pm',
            },
          ]}
        />
      ),
      ['30 minutes or half an hour after 4 pm is 4:30 pm.'],
      ['What other activities last half an hour?'],
    ),
  ]),
  section(C14, 'around', 'A swimming pool timetable and the zoo show times.', { scene: 'park', sprites: ['dolphin', 'parrot'] }, [
    s(
      'shows',
      'Zoo show times',
      'TB 1B p. 106',
      () => (
        <AskAbout
          tag="mathematics around us"
          scene="park"
          intro="The zoo show times."
          visual={
            <div className="lx-measure">
              <span className="lx-say">Dolphin splash: 10:00 – 10:30 am</span>
              <span className="lx-say">Parrot parade: 11:00 – 12:00 noon</span>
              <span className="lx-say">Koala chat: 2:30 – 3:00 pm</span>
              <span className="lx-say">Panda lunch: 3:30 – 4:30 pm</span>
            </div>
          }
          qs={[
            {
              ask: 'How long is the dolphin splash?',
              options: ['30 min', '1 h'],
              answer: '30 min',
            },
            {
              ask: 'How long is the parrot parade?',
              options: ['30 min', '1 h'],
              answer: '1 h',
            },
            {
              ask: 'Which show starts at 2:30 pm?',
              options: ['Koala chat', 'Panda lunch', 'Dolphin splash'],
              answer: 'Koala chat',
            },
          ]}
        />
      ),
      ['Can you think of other examples of telling time?'],
    ),
  ]),
  section(C14, 'think', 'Can both be correct? Which clock shows 1:45? When did the baker start?', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
    s('both', 'Are they correct?', 'TB 1B p. 107', () => (
      <ClaimVote
        prompt={
          <>
            <b>Who is correct?</b>
          </>
        }
        visual={<ClockFace h={9} m={0} size={8} />}
        claims={[
          {
            who: 'jessie',
            text: 'Owen is in school at 9 o’clock.',
            right: true,
          },
          {
            who: 'ravi',
            text: 'Owen is sleeping at 9 o’clock.',
            right: true,
          },
        ]}
        why="Both! 9 am is school time and 9 pm is bedtime. am and pm tell us which."
      />
    )),
    s(
      '145',
      'Which clock shows 1:45?',
      'TB 1B p. 107',
      () => (
        <AskAbout
          tag="thinking aloud"
          scene="class"
          intro="Look at the hour hand carefully."
          visual={row(
            <>
              <div>
                <ClockFace h={1} m={45} size={8} />
                <span className="lx-say">A</span>
              </div>
              <div>
                <ClockFace h={9} m={5} size={8} />
                <span className="lx-say">B</span>
              </div>
              <div>
                <ClockFace h={2} m={45} size={8} />
                <span className="lx-say">C</span>
              </div>
            </>,
          )}
          qs={[
            {
              ask: 'Which clock shows 1:45?',
              options: ['A', 'B', 'C'],
              answer: 'A',
            },
          ]}
        />
      ),
      ['At 1:45 the hour hand is between 1 and 2, nearly at 2.'],
    ),
    s(
      'baker',
      'The baker’s poem',
      'TB 1B p. 108',
      () => (
        <AskAbout
          tag="thinking aloud"
          scene="kitchen"
          intro="By the stove the baker stands. She mixes dough with floury hands. Half an hour of kneading done, then half an hour to bake each pretzel. At 10:30 the pretzels are ready, warm and golden, twisted and steady."
          visual={<ClockFace h={10} m={30} size={10} />}
          qs={[
            {
              ask: 'At what time did she start?',
              options: ['9:30', '10:00', '9:00'],
              answer: '9:30',
            },
          ]}
        />
      ),
      ['10:30 − 30 min = 10:00, 10:00 − 30 min = 9:30.'],
    ),
  ]),
  section(C14, 'learnt', 'Telling time, am and pm, one hour and half an hour: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 1B p. 109', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'jessie', text: '60 min = 1 h' }}
        cards={[
          {
            head: '10 am',
            body: '10 o’clock in the morning',
            visual: <ClockFace h={10} m={0} size={6} />,
          },
          {
            head: '3:30 pm',
            body: 'half an hour after 3 o’clock in the afternoon',
            visual: <ClockFace h={3} m={30} size={6} />,
          },
          {
            head: '7:20 pm',
            body: '20 minutes after 7 o’clock at night',
            visual: <ClockFace h={7} m={20} size={6} />,
          },
        ]}
      />
    )),
    s('review', 'Review', 'TB 1B p. 109 · review', () => (
      <ReadClock
        items={[
          { h: 4, m: 30 },
          { h: 6, m: 10 },
          { h: 12, m: 55 },
        ]}
      />
    )),
  ]),
]

const c14Tries: Deck[] = [
  letsTry(
    C14,
    1,
    'five',
    '96',
    'What is the time?',
    { scene: 'class', sprites: ['ravi', 'owl'] },
    [
      s('a', 'Let’s Try 1', 'TB 1B pp. 96–97', () => (
        <ReadClock
          intro="Zhiwei’s morning."
          items={[
            {
              h: 6,
              m: 5,
              ask: 'Zhiwei washes his face. What is the time?',
              sprite: 'ravi',
            },
            {
              h: 6,
              m: 30,
              ask: 'Zhiwei eats his breakfast. What is the time?',
              sprite: 'dumpling',
            },
            {
              h: 6,
              m: 45,
              ask: 'Zhiwei goes to school. What is the time?',
              sprite: 'tram',
            },
            {
              h: 7,
              m: 30,
              ask: 'Half an hour after 7 o’clock, the school whistle blows. What is the time?',
              sprite: 'whistle',
            },
          ]}
        />
      )),
    ],
    [
      s('m1', 'set the clock', 'more', () => (
        <SetClock
          targets={[
            [6, 5],
            [6, 45],
            [7, 30],
          ]}
        />
      )),
    ],
  ),
  letsTry(
    C14,
    2,
    'ampm',
    '100',
    'am or pm?',
    { scene: 'sky', sprites: ['kite', 'owl'] },
    [
      s('a', 'Let’s Try 2', 'TB 1B pp. 100–101', () => (
        <AmPm
          items={[
            { text: 'Grandpa reads a story at 9 …', sprite: 'owl', ans: 'pm' },
            {
              text: 'Grandpa jogs in the park at 8 …',
              sprite: 'ravi',
              ans: 'am',
            },
            {
              text: 'Grandpa flies a kite with his friends at 3 …',
              sprite: 'kite',
              ans: 'pm',
            },
            {
              text: 'Grandpa buys fruit at 10 … to make lunch that day.',
              sprite: 'starfruit',
              ans: 'am',
            },
          ]}
        />
      )),
    ],
    [
      s('m1', 'more', 'more', () => (
        <AmPm
          items={[
            {
              text: 'The owl hoots at midnight. 12 …',
              sprite: 'owl',
              ans: 'am',
            },
            { text: 'Lunch at 1 …', sprite: 'dumpling', ans: 'pm' },
          ]}
        />
      )),
    ],
  ),
  letsTry(
    C14,
    3,
    'hour',
    '104',
    'How long does it take?',
    { scene: 'kitchen', sprites: ['dumpling', 'pretzel'] },
    [
      s('a', 'Let’s Try 3', 'TB 1B pp. 104–105', () => (
        <Duration
          items={[
            {
              text: 'Mr Rahman’s family starts dinner at 7 pm and finishes at 8 pm. How long do they take?',
              start: [7, 0],
              end: [8, 0],
              ampm: 'pm',
            },
            {
              text: 'Grandma bakes pretzels from 10 am to 10:30 am. How long does she take?',
              start: [10, 0],
              end: [10, 30],
              ampm: 'am',
            },
          ]}
        />
      )),
    ],
    [
      s('m1', 'more', 'more', () => (
        <Duration
          items={[
            {
              text: 'A swim from 2:30 pm to 3 pm.',
              start: [2, 30],
              end: [3, 0],
              ampm: 'pm',
            },
            {
              text: 'A nap from 1 pm to 2 pm.',
              start: [1, 0],
              end: [2, 0],
              ampm: 'pm',
            },
          ]}
        />
      )),
    ],
  ),
]

const c14Tools: Deck[] = [
  tool(C14, 'setclock', 'Set the clock', 'Move the hands to a random time.', 'five', 'class', ['owl'], () => <SetClock />),
  tool(C14, 'readclock', 'Read the clock', 'What time is it?', 'five', 'class', ['owl'], () => (
    <ReadClock
      items={[
        { h: 2, m: 25 },
        { h: 8, m: 50 },
        { h: 11, m: 10 },
        { h: 5, m: 35 },
      ]}
    />
  )),
]

// ===========================================================================
// Chapter 15: Money (TB 1B pp. 110–125)
// ===========================================================================

const ALL_CASH = [5, 10, 20, 50, 100, 200, 500, 1000, 5000, 10000]

const c15: Deck[] = [
  section(
    C15,
    'opener',
    'Do I have enough money for the toy panda? That will be 90¢.',
    { scene: 'market', sprites: ['panda', 'jelly'] },
    [
      s('shop', 'At the toy shop', 'TB 1B pp. 110–111', () => (
        <Story
          scene="market"
          cast={[
            { who: 'jessie', x: 16 },
            { who: 'bolt', x: 78, flip: true },
          ]}
          lines={[
            {
              who: 'jessie',
              text: 'Do I have enough money to buy the *toy panda*?',
              show: row(
                <>
                  <Sprite name="panda" size={4} />
                  <span className="lx-price-tag">$12</span>
                </>,
              ),
            },
            {
              who: 'bolt',
              text: 'A jelly and a pretzel. That will be *90¢*. Thank you!',
              show: <CashRow cs={[50, 20, 20]} size={1.2} />,
            },
            { who: 'jessie', text: 'What can you buy with $1?', show: row(<><CashRow cs={[100]} size={1.4} /><Sprite name="jelly" size={3} /><Sprite name="pretzel" size={3} /><Sprite name="popsicle" size={3} /></>) },
          ]}
        />
      )),
    ],
    10,
  ),
  section(C15, 'count', 'Coins and notes, cents (¢) and dollars ($): count on from the biggest.', { scene: 'market', sprites: ['popsicle', 'kite'] }, [
    s('cash', 'Coins and notes', 'TB 1B p. 112', () => (
      <Teach
        title="Coins and notes we use"
        scene="sky"
        guide={{ who: 'pip', text: '¢ is for cents. $ is for dollars.' }}
        cards={[
          {
            head: 'coins',
            body: '5¢, 10¢, 20¢, 50¢ and $1',
            visual: <CashRow cs={[5, 10, 20, 50, 100]} size={0.8} />,
          },
          {
            head: 'notes',
            body: '$2, $5, $10, $50 and $100',
            visual: <CashRow cs={[200, 500, 1000, 5000, 10000]} size={0.7} />,
          },
        ]}
      />
    )),
    s('popsicle', 'Count the coins', 'TB 1B p. 113', () => <CountMoney items={[{ cs: [20, 20, 10, 10], what: 'popsicle', sprite: 'popsicle' }]} />, ['Count on from 20¢: 20¢, 40¢, 50¢, 60¢.']),
    s('kite', 'Count the notes', 'TB 1B p. 114', () => <CountMoney items={[{ cs: [1000, 200, 200], what: 'kite', sprite: 'kite' }]} />, ['Count on from $10: $10, $12, $14.']),
  ]),
  section(C15, 'exchange', 'Swap money for the same amount in different coins or notes.', { scene: 'market', sprites: ['gem'] }, [
    s('swap', 'Exchanging money', 'TB 1B pp. 115–116', () => (
      <Teach
        title="The same amount, different money"
        scene="sky"
        guide={{
          who: 'bolt',
          text: 'What other ways can you exchange for $1?',
        }}
        cards={[
          {
            head: '$1',
            body: '= 20¢ + 20¢ + 20¢ + 20¢ + 10¢ + 10¢',
            visual: <CashRow cs={[20, 20, 20, 20, 10, 10]} size={0.7} />,
          },
          {
            head: '20¢',
            body: '= 10¢ + 10¢',
            visual: <CashRow cs={[10, 10]} size={0.8} />,
          },
          {
            head: '$5',
            body: '= five $1 coins',
            visual: <CashRow cs={[100, 100, 100, 100, 100]} size={0.7} />,
          },
        ]}
      />
    )),
    s('quiz', 'Swap it', 'TB 1B pp. 115–116', () => (
      <AskAbout
        tag="exchanging money"
        scene="market"
        visual={<Cash c={100} size={2} />}
        qs={[
          {
            ask: '$1 = 20¢ coins + 2 ten-cent coins. How many 20¢ coins?',
            options: [3, 4, 5],
            answer: 4,
          },
          { ask: '$1 = how many 50¢ coins?', options: [2, 5, 10], answer: 2 },
          {
            ask: '20¢ = how many 10¢ coins?',
            options: [2, 10, 20],
            answer: 2,
          },
        ]}
      />
    )),
  ]),
  section(C15, 'compare', 'Who has more money? Which costs less? Which set has the most?', { scene: 'market', sprites: ['pretzel', 'popsicle'] }, [
    s(
      'who',
      'Who has more money?',
      'TB 1B p. 117',
      () => (
        <CompareMoney
          sets={[
            { name: 'Nora', cs: [50, 20, 10, 5], face: 'jessie' },
            { name: 'Owen', cs: [20, 20, 10, 10], face: 'ravi' },
          ]}
          intro="Both have 4 coins."
          qs={[
            {
              ask: 'How much does Nora have?',
              options: ['85¢', '75¢', '4¢'],
              answer: '85¢',
            },
            {
              ask: 'How much does Owen have?',
              options: ['60¢', '40¢', '4¢'],
              answer: '60¢',
            },
            {
              ask: 'Who has more money?',
              options: ['Nora', 'Owen'],
              answer: 'Nora',
            },
          ]}
        />
      ),
      ['85 is greater than 60. Same number of coins, different amounts!'],
    ),
    s(
      'less',
      'Which costs less?',
      'TB 1B p. 118',
      () => (
        <Shop
          items={[
            { name: 'pretzel', sprite: 'pretzel', price: 200 },
            { name: 'popsicle', sprite: 'popsicle', price: 300 },
          ]}
          qs={[
            {
              ask: 'Which costs less?',
              options: ['pretzel', 'popsicle'],
              answer: 'pretzel',
            },
          ]}
        />
      ),
      ['2 is smaller than 3.'],
    ),
    s(
      'sets',
      'Which set has the least?',
      'TB 1B p. 119',
      () => (
        <CompareMoney
          sets={[
            { name: 'Set A', cs: [20, 20, 20, 5] },
            { name: 'Set B', cs: [50, 20, 10] },
            { name: 'Set C', cs: [10, 10, 10, 5] },
          ]}
          qs={[
            {
              ask: 'Which set has the smallest amount of money?',
              options: ['Set A', 'Set B', 'Set C'],
              answer: 'Set C',
            },
          ]}
        />
      ),
      ['A: 65¢. B: 80¢. C: 35¢.'],
    ),
  ]),
  section(C15, 'addsub', 'How much altogether? How much change? How much more do I need?', { scene: 'market', sprites: ['jelly', 'pretzel'] }, [
    s(
      'pay',
      'How much altogether?',
      'TB 1B p. 120',
      () => (
        <Shop
          items={[
            { name: 'jelly', sprite: 'jelly', price: 50 },
            { name: 'pretzel', sprite: 'pretzel', price: 40 },
          ]}
          intro="Owen buys a jelly and a pretzel."
          qs={[
            {
              ask: 'How much does Owen pay altogether?',
              options: ['90¢', '80¢', '10¢'],
              answer: '90¢',
            },
          ]}
        />
      ),
      ['50¢ + 40¢ = 90¢. 5 tens + 4 tens = 9 tens.'],
    ),
    s(
      'change',
      'How much change?',
      'TB 1B p. 121',
      () => (
        <Shop
          items={[{ name: 'drum', sprite: 'drum', price: 1800 }]}
          intro="The drum costs $18. Owen gives $20."
          qs={[
            {
              ask: 'How much change does Owen get back?',
              options: ['$2', '$8', '$38'],
              answer: '$2',
            },
          ]}
        />
      ),
      ['$20 − $18 = $2.'],
    ),
    s(
      'more',
      'How much more?',
      'TB 1B p. 121',
      () => (
        <Shop
          items={[{ name: 'whistle', sprite: 'whistle', price: 80 }]}
          intro="The whistle costs 80¢. Clara has 30¢."
          qs={[
            {
              ask: 'How much more does Clara need?',
              options: ['50¢', '110¢', '30¢'],
              answer: '50¢',
            },
          ]}
        />
      ),
      ['80¢ − 30¢ = 50¢.'],
    ),
    s('payexact', 'More: pay exactly', 'TB 1B pp. 120–122 · more', () => <PayExact />),
  ]),
  section(C15, 'around', 'Singapore coins and notes; paying with cash or by phone.', { scene: 'market', sprites: ['gem', 'gem'] }, [
    s('cash', 'Coins, notes and e-payment', 'TB 1B p. 123', () => (
      <Teach
        title="Paying for things"
        scene="market"
        guide={{
          who: 'ravi',
          text: 'Which is better: e-payment, or coins and notes?',
        }}
        cards={[
          {
            head: 'look closely',
            body: 'What is on a $1 coin? Whose picture is on the notes?',
            visual: <CashRow cs={[100, 200]} size={0.9} />,
          },
          {
            head: 'enough money?',
            body: 'A paint set costs $8. I have $5 + $2. Is it enough?',
            visual: <CashRow cs={[500, 200]} size={0.8} />,
          },
          {
            head: 'e-payment',
            body: 'Paying with a phone or a card.',
            visual: <span className="lx-plate-count">tap</span>,
          },
        ]}
      />
    )),
  ]),
  section(C15, 'think', 'Two snacks for 90¢? More coins, more money?', { scene: 'market', sprites: ['jelly', 'pretzel'] }, [
    s(
      'snacks',
      'The snack machine',
      'TB 1B p. 124',
      () => (
        <Shop
          items={[
            { name: 'pretzel', sprite: 'pretzel', price: 70 },
            { name: 'starfruit', sprite: 'starfruit', price: 80 },
            { name: 'jelly', sprite: 'jelly', price: 60 },
            { name: 'popsicle', sprite: 'popsicle', price: 30 },
            { name: 'plum', sprite: 'plum', price: 90 },
            { name: 'dumpling', sprite: 'dumpling', price: 40 },
            { name: 'grapes', sprite: 'grapes', price: 100 },
            { name: 'lemon', sprite: 'lemon', price: 50 },
          ]}
          intro="Arjun buys 2 different snacks for 90¢."
          qs={[
            {
              ask: 'Which two can he buy?',
              options: ['popsicle and jelly', 'pretzel and lemon', 'plum and dumpling'],
              answer: 'popsicle and jelly',
            },
            {
              ask: 'Another way?',
              options: ['dumpling and lemon', 'grapes and popsicle', 'starfruit and jelly'],
              answer: 'dumpling and lemon',
            },
          ]}
        />
      ),
      ['30¢ + 60¢ = 90¢. 40¢ + 50¢ = 90¢. What would you buy with $1?'],
    ),
    s('coins', 'More coins, more money?', 'TB 1B p. 124', () => (
      <ClaimVote
        prompt={
          <>
            Arjun has 5 coins: 10¢, 10¢, 10¢, 5¢, 5¢. Nurul has 4 coins: 50¢, 20¢, 20¢, 10¢. <b>Who has more money?</b>
          </>
        }
        visual={row(
          <>
            <CashRow cs={[10, 10, 10, 5, 5]} size={0.8} />
            <CashRow cs={[50, 20, 20, 10]} size={0.8} />
          </>,
        )}
        claims={[
          {
            who: 'ravi',
            text: 'Arjun: I have 5 coins, so I have more money.',
            right: false,
          },
          {
            who: 'jessie',
            text: 'Nurul: I have 4 coins, but I have more money.',
            right: true,
          },
        ]}
        why="Count the money, not the coins: Arjun has 40¢, Nurul has $1."
      />
    )),
  ]),
  section(C15, 'learnt', 'Counting, exchanging and comparing money: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 1B p. 125', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Count the money, not the coins!' }}
        cards={[
          {
            head: 'counting',
            body: 'Make an amount with different coins and notes.',
            visual: <CashRow cs={[50, 20, 10]} size={0.8} />,
          },
          {
            head: 'comparing',
            body: '90¢ is greater than 60¢. Set A has more money.',
            visual: eq(`${money(90)} > ${money(60)}`),
          },
        ]}
      />
    )),
    s('review', 'Review', 'TB 1B p. 125 · review', () => (
      <CountMoney
        items={[
          { cs: [50, 20, 20, 5], what: 'jelly', sprite: 'jelly' },
          { cs: [500, 200, 100], what: 'yo-yo', sprite: 'yoyo' },
        ]}
      />
    )),
  ]),
]

const c15Tries: Deck[] = [
  letsTry(
    C15,
    1,
    'count',
    '113',
    'Count the coins',
    { scene: 'market', sprites: ['popsicle', 'jelly'] },
    [
      s(
        'a',
        'Let’s Try 1',
        'TB 1B p. 113',
        () => (
          <CountMoney
            items={[
              { cs: [50, 20, 10], what: 'popsicle', sprite: 'popsicle' },
              { cs: [10, 20, 50, 10, 10], what: 'jelly', sprite: 'jelly' },
            ]}
          />
        ),
        ['80¢. 50¢ + 20¢ + 10¢ + 10¢ + 10¢ = 100¢ = $1.'],
      ),
    ],
    [s('m1', 'pay exactly', 'more', () => <PayExact price={75} what="pretzel" sprite="pretzel" />)],
  ),
  letsTry(
    C15,
    2,
    'count',
    '114',
    'Count the notes',
    { scene: 'market', sprites: ['yoyo', 'kite'] },
    [
      s('a', 'Let’s Try 2', 'TB 1B p. 114', () => (
        <CountMoney
          items={[
            { cs: [500, 200, 200], what: 'yo-yo', sprite: 'yoyo' },
            { cs: [1000, 1000, 500, 200], what: 'kite', sprite: 'kite' },
          ]}
        />
      )),
    ],
    [s('m1', 'pay exactly', 'more', () => <PayExact price={1500} what="drum" sprite="drum" purse={[100, 200, 500, 1000]} />)],
  ),
  letsTry(
    C15,
    3,
    'exchange',
    '115',
    'Exchange $1',
    { scene: 'market', sprites: ['gem'] },
    [
      s('a', 'Let’s Try 3', 'TB 1B p. 115', () => (
        <AskAbout
          tag="exchanging money"
          scene="market"
          visual={<Cash c={100} size={2} />}
          qs={[
            {
              ask: '1 one-dollar coin = ? twenty-cent coins and 2 ten-cent coins',
              options: [3, 4, 5],
              answer: 4,
            },
            {
              ask: '1 twenty-cent coin = ? ten-cent coins',
              options: [2, 4, 20],
              answer: 2,
            },
          ]}
        />
      )),
    ],
    [
      s('m1', 'more swaps', 'more', () => (
        <AskAbout
          tag="exchanging money"
          scene="market"
          visual={<Cash c={50} size={2} />}
          qs={[
            { ask: '50¢ = ? ten-cent coins', options: [5, 10, 50], answer: 5 },
            {
              ask: '50¢ = 20¢ + 20¢ + ?',
              options: ['10¢', '5¢', '20¢'],
              answer: '10¢',
            },
          ]}
        />
      )),
    ],
  ),
  letsTry(
    C15,
    4,
    'exchange',
    '116',
    'Exchange notes',
    { scene: 'market', sprites: ['gem'] },
    [
      s('a', 'Let’s Try 4', 'TB 1B p. 116', () => (
        <AskAbout
          tag="exchanging money"
          scene="market"
          visual={<Cash c={10000} size={1.6} />}
          qs={[
            {
              ask: '1 hundred-dollar note = ? ten-dollar notes and 1 fifty-dollar note',
              options: [4, 5, 10],
              answer: 5,
            },
            {
              ask: 'Which is one way to exchange a $50 note?',
              options: ['5 × $10', '5 × $5', '2 × $10'],
              answer: '5 × $10',
            },
          ]}
        />
      )),
    ],
    [
      s('m1', 'more swaps', 'more', () => (
        <AskAbout
          tag="exchanging money"
          scene="market"
          visual={<Cash c={1000} size={1.6} />}
          qs={[
            {
              ask: '$10 = ? five-dollar notes',
              options: [2, 5, 10],
              answer: 2,
            },
            {
              ask: '$10 = $5 + $2 + $2 + ?',
              options: ['$1', '$2', '$5'],
              answer: '$1',
            },
          ]}
        />
      )),
    ],
  ),
  letsTry(
    C15,
    5,
    'compare',
    '117',
    'Who has less money?',
    { scene: 'market', sprites: ['jessie', 'ravi'] },
    [
      s('a', 'Let’s Try 5', 'TB 1B p. 117', () => (
        <CompareMoney
          sets={[
            { name: 'Owen', cs: [1000, 500, 200, 100], face: 'ravi' },
            { name: 'Aisha', cs: [1000, 500, 200, 200], face: 'jessie' },
          ]}
          qs={[
            {
              ask: 'How much does Owen have?',
              options: ['$18', '$17', '$4'],
              answer: '$18',
            },
            {
              ask: 'How much does Aisha have?',
              options: ['$19', '$18', '$4'],
              answer: '$19',
            },
            {
              ask: 'Who has less money?',
              options: ['Owen', 'Aisha'],
              answer: 'Owen',
            },
          ]}
        />
      )),
    ],
    [
      s('m1', 'coins', 'more', () => (
        <CompareMoney
          sets={[
            { name: 'Sam', cs: [50, 50, 20] },
            { name: 'Lina', cs: [100, 10, 10] },
          ]}
          qs={[
            {
              ask: 'Who has more money?',
              options: ['Sam', 'Lina', 'the same'],
              answer: 'the same',
            },
          ]}
        />
      )),
    ],
  ),
  letsTry(
    C15,
    6,
    'compare',
    '118',
    'Costs more, costs less',
    { scene: 'market', sprites: ['drum', 'paintbrush'] },
    [
      s(
        'a',
        'Let’s Try 6',
        'TB 1B p. 118',
        () => (
          <Shop
            items={[
              { name: 'drum', sprite: 'drum', price: 6500 },
              { name: 'big lantern', sprite: 'lantern', price: 7900 },
              { name: 'paintbrush', sprite: 'paintbrush', price: 95 },
              { name: 'stamp', sprite: 'stamp', price: 80 },
            ]}
            qs={[
              {
                ask: '(a) Which costs more: the drum or the big lantern?',
                options: ['drum', 'big lantern'],
                answer: 'big lantern',
              },
              {
                ask: '(b) Which costs less: the paintbrush or the stamp?',
                options: ['paintbrush', 'stamp'],
                answer: 'stamp',
              },
            ]}
          />
        ),
        ['79 is greater than 65. 80 is smaller than 95.'],
      ),
    ],
    [
      s('m1', 'more', 'more', () => (
        <Shop
          items={[
            { name: 'kite', sprite: 'kite', price: 1200 },
            { name: 'yo-yo', sprite: 'yoyo', price: 900 },
          ]}
          qs={[
            {
              ask: 'Which costs less?',
              options: ['kite', 'yo-yo'],
              answer: 'yo-yo',
            },
          ]}
        />
      )),
    ],
  ),
  letsTry(
    C15,
    7,
    'compare',
    '119',
    'The greatest amount',
    { scene: 'market', sprites: ['gem', 'gem'] },
    [
      s(
        'a',
        'Let’s Try 7',
        'TB 1B p. 119',
        () => (
          <CompareMoney
            sets={[
              { name: 'Set A', cs: [500, 100, 100, 100] },
              { name: 'Set B', cs: [1000, 500] },
              { name: 'Set C', cs: [1000, 100, 100] },
            ]}
            qs={[
              {
                ask: 'Which set has the greatest amount of money?',
                options: ['Set A', 'Set B', 'Set C'],
                answer: 'Set B',
              },
            ]}
          />
        ),
        ['A: $8. B: $15. C: $12.'],
      ),
    ],
    [
      s('m1', 'least', 'more', () => (
        <CompareMoney
          sets={[
            { name: 'Set A', cs: [50, 20] },
            { name: 'Set B', cs: [20, 20, 20, 20] },
            { name: 'Set C', cs: [50, 10, 5] },
          ]}
          qs={[
            {
              ask: 'Which set has the least money?',
              options: ['Set A', 'Set B', 'Set C'],
              answer: 'Set C',
            },
          ]}
        />
      )),
    ],
  ),
  letsTry(
    C15,
    8,
    'addsub',
    '122',
    'At the toy shop',
    { scene: 'market', sprites: ['rocket', 'lantern'] },
    [
      s(
        'a',
        'Let’s Try 8',
        'TB 1B p. 122',
        () => (
          <Shop
            items={[
              { name: 'toy rocket', sprite: 'rocket', price: 900 },
              { name: 'lantern', sprite: 'lantern', price: 1700 },
              { name: 'cactus', sprite: 'cactus', price: 600 },
              { name: 'stool', sprite: 'stool', price: 1000 },
              { name: 'drum', sprite: 'drum', price: 1000 },
              { name: 'hat', sprite: 'hat', price: 300 },
              { name: 'yo-yo', sprite: 'yoyo', price: 500 },
              { name: 'toy panda', sprite: 'panda', price: 800 },
            ]}
            qs={[
              {
                ask: '(a) Clara buys a toy rocket and a hat. How much does she pay?',
                options: ['$12', '$6', '$11'],
                answer: '$12',
              },
              {
                ask: '(b) Leo buys a lantern and gives $20. How much change?',
                options: ['$3', '$7', '$37'],
                answer: '$3',
              },
              {
                ask: '(c) Which two things have the same price?',
                options: ['stool and drum', 'hat and yo-yo', 'cactus and toy panda'],
                answer: 'stool and drum',
              },
            ]}
          />
        ),
        ['$9 + $3 = $12. $20 − $17 = $3.'],
      ),
    ],
    [s('m1', 'pay exactly', 'more', () => <PayExact price={800} what="toy panda" sprite="panda" purse={[100, 200, 500, 1000]} />)],
  ),
]

const c15Tools: Deck[] = [
  tool(C15, 'pay', 'Pay exactly', 'Drag coins and notes to pay a random price.', 'count', 'market', ['kite'], () => <PayExact />),
  tool(C15, 'paydollars', 'Pay in dollars', 'Random prices in dollars.', 'addsub', 'market', ['drum'], () => <PayExact purse={[100, 200, 500, 1000, 5000]} prices={[300, 700, 900, 1200, 1500, 1800, 2500, 4000]} what="drum" sprite="drum" />),
  tool(C15, 'allcash', 'Coins and notes', 'All our coins and notes.', 'count', 'market', ['gem'], () => (
    <AskAbout
      tag="money"
      scene="market"
      visual={<CashRow cs={ALL_CASH} />}
      qs={[
        {
          ask: 'Which is the coin worth the most?',
          options: ['$1', '50¢', '20¢'],
          answer: '$1',
        },
        {
          ask: 'Which is the note worth the least?',
          options: ['$2', '$5', '$10'],
          answer: '$2',
        },
      ]}
    />
  )),
]

export const TB_DECKS_5: Deck[] = [...c13, ...c13Tries, ...c13Tools, ...c14, ...c14Tries, ...c14Tools, ...c15, ...c15Tries, ...c15Tools]
