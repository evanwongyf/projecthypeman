import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'The compass does one thing: it tells you where magnetic north is. Everything else — bearings, back bearings, setting the map, walking a leg at night — is you using that one fact. Which means the instrument is simple and the drills around it are where the skill lives.',
  nutshell: [
    'The **card is fixed to the magnet** and stays still while the body turns around it. You are not turning a dial to a number; you are turning the instrument until the lubber line crosses the number the card already held.',
    'Two holds, one difference: **compass-to-cheek with the prism UP** for accuracy, **centre-hold with the prism DOWN** for movement.',
    'A **back bearing** is your bearing plus 3200 mils, and minus 6400 if that overflows. It is how you check you are still on the line you set out on.',
    'Every compass has its own fixed error. **Calibrate once**, write the correction on the back in masking tape, apply it forever.',
    'The needle lies near anything ferrous: a vehicle, a rifle, a power line, the eyelets of your own webbing.',
  ],
  sections: [
    {
      id: 'the-card',
      title: 'Reading the card',
      blocks: [{ t: 'nav-viz', viz: 'compass-dial' }],
    },
    {
      id: 'the-holds',
      title: 'The two holds',
      lead: 'Same instrument, two drills. People get taught both and then use whichever they remember; they are for different jobs.',
      blocks: [
        { t: 'nav-viz', viz: 'compass-holds' },
        {
          t: 'table',
          head: ['', 'Compass-to-cheek', 'Centre-hold'],
          rows: [
            ['Lid', 'About 90°, sighting wire standing up', 'Flat, 180°'],
            ['Prism', 'UP, parallel to the glass, in focus', 'DOWN, folded'],
            ['Read', 'Through the prism, under the hairline', 'From above, at the lubber line'],
            ['Accuracy', 'Best the instrument will give — a degree or so', 'A few degrees'],
            ['For', 'Taking a bearing to something you can see', 'Walking on a bearing; rough bearings on the move'],
          ],
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'The thumb is not a flourish',
          text: 'Resting your thumb against your cheek is what makes compass-to-cheek *repeatable*. Without a physical stop the instrument sits a little differently every time and your three readings scatter. Take any bearing three times and use the middle one; a single reading is a guess with a number attached.',
        },
        {
          t: 'callout',
          tone: 'myth',
          title: 'On the "ten-step" centre-hold',
          text: 'The centre-hold is often presented as a ten-step drill and then shown in about six. There is no secret extra detail: the hold is open the lid, leave the prism down, free the screw, cup it at the chest, turn the body, walk. If you are counting steps rather than checking the prism is down, you have learned the wrong thing.',
        },
      ],
    },
    {
      id: 'calibration',
      title: 'Calibrating your own compass',
      blocks: [
        { t: 'nav-viz', viz: 'calibration' },
        {
          t: 'p',
          text: 'Find a calibration point with a published bearing to a marker, sight it, and compare. Reading high means subtract; reading low means add. The label goes on the **back of the compass** in masking tape, not in a notebook in your pack, because the whole point is that it is in your hand at the moment you need it.',
        },
      ],
    },
    {
      id: 'setting-the-map',
      title: 'Setting the map',
      lead: 'The step people skip because it feels like admin. It is the step that makes everything else cheap.',
      blocks: [
        { t: 'nav-viz', viz: 'setting-map' },
        {
          t: 'p',
          text: 'A set map is one whose north points at north, so that a road bending left on the paper bends left in front of you. Until it is set, every judgement you make has to be mentally rotated — and under load, in the dark, tired, you *will* get that rotation wrong. Set it and leave it set: do not turn it round to read a label.',
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'Setting by features beats setting by compass',
          text: 'If you can identify two features on the ground and on the map, turning the map until the line between them agrees is faster than getting a compass out, and it needs no instrument. Check with a third feature — two can line up in two opposite ways.',
        },
      ],
    },
    {
      id: 'where-it-lies',
      title: 'Where the needle lies to you',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Not on a vehicle, not on a bonnet, not inside a vehicle',
            'Rifle laid down and at arm’s length, not slung across your chest',
            'Away from power lines, pylons, steel fences, culverts, reinforced concrete',
            'Off your own webbing — eyelets, buckles and a bayonet are all steel',
            'Watch and phone out of the way, if the reading matters',
            'Three readings, same hold, take the middle one',
          ],
        },
      ],
    },
  ],
  sources: [
    'Publicly published prismatic compass handling instructions and user guides.',
    'U.S. Army. *TC 3-25.26: Map Reading and Land Navigation* (publicly released), compass chapter.',
  ],
  related: ['military/navigation/the-three-norths', 'military/navigation/the-protractor', 'military/navigation/fixing-your-position'],
}

export default guide
