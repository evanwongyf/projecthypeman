import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Under pressure, people say the first thing that comes to mind, and the first thing that comes to mind in a confrontation is usually escalatory. A script is not insincerity: it is a decision made in advance, when you were calm, about what you will say when you are not. This page is a bank of scripts for the situations that recur, with the reasoning behind each one.',
  nutshell: [
    'Scripts work because they **remove the decision** at the moment adrenaline is highest.',
    'The shape that works: **name the behaviour, state the expectation, offer a choice, walk away**.',
    'Avoid: questions you do not want answered (“why are you doing that?”), sarcasm, public negotiation, and anything about the student rather than the act.',
    'Allow **take-up time**: give the instruction and turn away. Standing and watching turns an instruction into a contest.',
    'Keep the script, change the tone: **calm, quiet, slow and brief** does most of the work.',
  ],
  sections: [
    {
      id: 'shape',
      title: 'The shape of a good correction',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Use the name, then pause', body: 'One second of silence gets attention without volume.' },
            { title: '2. Describe the behaviour, not the character', body: '“You are turned around and talking” — not “you are being rude”.' },
            { title: '3. State the expectation', body: '“I need you facing this way and writing.” Short, specific, present tense.' },
            { title: '4. Give a reason or a choice if it helps', body: '“So you can see the board.” Or: “Here or at the front — you choose.”' },
            { title: '5. Thank them and move away', body: '“Thank you.” Then turn to someone else. Take-up time is the step most often skipped.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Say thank you, not please', text: '“Thank you” assumes compliance and closes the exchange. “Please” leaves it open and invites a reply.' },
      ],
    },
    {
      id: 'bank',
      title: 'The bank',
      blocks: [
        {
          t: 'example',
          title: 'Low-level disruption',
          lines: [
            { label: 'Talking during instruction', text: '“Leila, you’re talking and I’m teaching. Pens down, eyes here. Thank you.”' },
            { label: 'Calling out', text: '“Hands up, thanks. I’ll come to you next.” Then genuinely come to them next.' },
            { label: 'Not started', text: '“Question one only. I’ll be back in two minutes to see it.”' },
            { label: 'Phone out', text: '“Phone in the bag, thanks.” Walk away. Do not stand over them; do not touch the phone.' },
            { label: 'Chair tilting', text: '“Four legs, thanks.” No further words needed.' },
            { label: 'Second-order argument', text: '“I hear you. Phone in the bag first, and I’ll talk to you about it at the end.” Deferring the dispute rather than winning it.' },
          ],
        },
        {
          t: 'example',
          title: 'Refusal and confrontation',
          lines: [
            { label: 'Flat refusal', text: '“I’ve asked you to move. I’m going to carry on teaching and give you a moment to decide.” Then do exactly that.' },
            { label: '“You can’t make me.”', text: '“You’re right, I can’t. I’m asking. I’d rather you chose it.”' },
            { label: 'Swearing (not directed)', text: '“That language isn’t for the classroom. Carry on with question three.” Deal with the small thing; do not make it the headline.' },
            { label: 'Swearing (directed at you)', text: '“That’s a step too far. Step outside and I’ll be with you in one minute.” Then follow the school system, calmly, in full.' },
            { label: 'Audience forming', text: '“Everyone else, question four. I’ll come round.” Remove the audience before addressing the student.' },
            { label: 'Refusing to leave', text: '“I’ve asked twice. If you stay, I’ll ask for support — that’s your choice.” Then do it without further warnings.' },
          ],
        },
        {
          t: 'example',
          title: 'Repair and reset',
          lines: [
            { label: 'After an incident, at the door', text: '“Yesterday was rough. That’s finished. Today you start the same as everyone else. Deal?”' },
            { label: 'When you got it wrong', text: '“I was sharp with you yesterday and I shouldn’t have been. I’m sorry. The thing I asked you to do still stands.”' },
            { label: 'When a sanction has to stand', text: '“I understand you’re angry. The detention stays because of what happened, not because of who you are. I’ll see you at four and then it’s done.”' },
            { label: 'Reintegration after exclusion', text: '“Here’s what today looks like, here’s who to go to if it gets hard, here’s the signal. Nothing from last week is coming with us.”' },
            { label: 'Private praise', text: '“I noticed you started straight away today. That’s what I meant. Keep doing that.”' },
          ],
        },
        {
          t: 'example',
          title: 'Whole class',
          lines: [
            { label: 'Noise creeping up', text: 'Stop. Stand still. Wait. Say nothing. When it drops: “Thank you. Back to it.”' },
            { label: 'Re-setting after a bad lesson', text: '“Last lesson didn’t work and that’s on both of us. Here’s what changes today: three things, written on the board.”' },
            { label: 'Transition', text: '“In thirty seconds: pens down, books closed, facing me. Starting now.” Count it.' },
            { label: 'Collective off-task', text: '“Everyone stop. Pens down. This is not the standard. Thirty seconds silence, then we restart from question two.”' },
            { label: 'Ending well', text: '“That was better than Tuesday, specifically because you settled fast after the video. Same again Thursday.”' },
          ],
        },
      ],
    },
    {
      id: 'avoid',
      title: 'Phrases to drop',
      blocks: [
        {
          t: 'table',
          head: ['Instead of', 'Say', 'Why'],
          rows: [
            ['“Why are you doing that?”', '“Pen down, facing this way, thank you.”', 'Invites a justification you then have to argue with.'],
            ['“How many times do I have to tell you?”', '“Second reminder. Next step is a move.”', 'Rhetorical questions escalate; the ladder informs.'],
            ['“You’re being rude.”', '“Talking over me is rude. Stop and listen.”', 'Separates the act from the person.'],
            ['“Do you want a detention?”', '“That’s a detention. Carry on with the work.”', 'Never offer a sanction as a question.'],
            ['“The whole class is waiting because of you.”', '“I’ll be with the class in a moment.”', 'Public shaming creates a hostage dynamic.'],
            ['“I don’t care what he did.”', '“I’ll deal with that next. Right now, you.”', 'Fairness matters to students; acknowledge it and defer it.'],
            ['“Get out.”', '“Step outside and wait for me.”', 'Specific, bounded, and keeps the student in your care.'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The rule about anger', text: 'If you are angry, say less and slower, and defer the conversation. Nothing said in temper in front of thirty witnesses has ever improved a class, and it is the single thing most likely to end up in a complaint.' },
      ],
    },
    {
      id: 'practice',
      title: 'Making scripts yours',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Choose five scripts for the situations you actually face, not twenty.',
            'Say them aloud before you need them — in the car, in an empty room.',
            'Rehearse with a colleague who plays the student, including the comeback.',
            'Keep the same wording across the week so students learn what each phrase means.',
            'Write down what you said after an incident that went badly, and rewrite it for next time.',
            'Agree common scripts across a department so students hear one voice.',
          ],
        },
        { t: 'quote', text: 'Decide what you will say while you can still think clearly. The moment itself is not when you want to be inventing.', by: 'Why scripts exist' },
      ],
    },
  ],
  sources: [
    'Rogers, B. (2015). Classroom Behaviour, 4th edition. Sage.',
    'Lemov, D. (2021). Teach Like a Champion 3.0. Jossey-Bass.',
    'Dix, P. (2017). When the Adults Change, Everything Changes. Independent Thinking Press.',
    'Education Endowment Foundation (2021). Improving behaviour in schools: guidance report.',
  ],
  related: ['teaching/classroom-management/escalation-and-consequences', 'teaching/classroom-management/de-escalation', 'teaching/classroom-management/proactive-strategies', 'teaching/classroom-management/hard-classes-and-individuals'],
}

export default guide
