import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Adolf Jost published two laws of memory in 1897, in the *Zeitschrift für Psychologie*, while a student of Georg Müller. They have been quoted ever since — Estes called them &ldquo;among the most enduring and ubiquitous principles of memory&rdquo; — and almost nobody has asked what they imply. Wixted (2004) makes that case bluntly: not one detailed effort to grapple with the theoretical implications of Jost&rsquo;s law of forgetting can be identified in the whole of the twentieth-century literature. The law is not a curiosity. It is a constraint that rules out the forgetting curve most people carry in their heads.',
  nutshell: [
    'Jost&rsquo;s laws start from a premise that has to be set up deliberately: **two memory traces of equal present strength but different ages**.',
    '**First law:** the older trace benefits more from an additional learning trial.',
    '**Second law (the law of forgetting):** the older trace decays more slowly from here on.',
    'A memory&rsquo;s **age is a separate variable from its strength**. Two things can be equally well known and have completely different futures.',
    'The law is **incompatible with simple exponential forgetting**, because under one exponential rate equal strength implies an identical future.',
    'Wixted&rsquo;s argument: the law implies **consolidation**, and therefore an interference theory of forgetting quite different from the cue-overload account the field has assumed for decades.',
  ],
  sections: [
    {
      id: 'the-setup',
      title: 'The premise everyone skips',
      blocks: [
        {
          t: 'p',
          text: 'Most statements of Jost&rsquo;s law lose the first half of it. The law says nothing about a strong memory versus a weak one, and nothing about an old memory versus a new one in general. It speaks about the single case where **the two are equal in strength right now** and differ only in age. Getting to that case takes work — typically an older list learned to a higher degree, left to decay until a newer, less well-learned list has caught up with it.',
        },
        {
          t: 'quote',
          text: 'Jost’s laws hold that if two associations (i.e., two memory traces) are of equal strength but different ages, the older one will (a) benefit more from an additional learning trial and (b) decay less rapidly in a given period of time than the younger one.',
          by: 'Wixted (2004), summarising Youtz (1941)',
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'Why the premise matters',
          text: 'Without it the law collapses into something either obvious or false. &ldquo;Old memories last longer&rdquo; is false — most old memories are gone. &ldquo;Stronger memories last longer&rdquo; is a different claim. Jost holds strength constant so that age is the only thing left to do the work, which is what makes it a law about consolidation rather than a summary of a curve.',
        },
      ],
    },
    {
      id: 'the-lab',
      title: 'Watch the two traces cross',
      lead: 'Both curves pass through the same strength at time 20. Run time forward and compare what each loses next. Then switch the decay form and watch the law become impossible.',
      blocks: [
        { t: 'mem-lab', viz: 'jost-curves' },
        {
          t: 'p',
          text: 'The power form used here, \\(R(t) = N_1 t^{-k}\\), is the one Wixted uses to illustrate the law: \\(N_1\\) is the amount remembered after one unit of time and \\(k\\) governs the proportional rate of decay. Both curves in the lab share the same \\(k\\). Nothing about the older trace has been made intrinsically better — it is older, and that is enough.',
        },
        {
          t: 'math',
          tex: 'R(t) = N_1\\,t^{-k}',
          caption: 'A power function. Its defining property is that the proportional rate of loss falls as time passes, which is exactly what produces Jost’s law.',
        },
      ],
    },
    {
      id: 'why-not-exponential',
      title: 'Why exponential forgetting cannot be right',
      blocks: [
        {
          t: 'p',
          text: 'Under \\(R(t) = N_0 e^{-kt}\\) the proportional rate of loss is constant: a memory loses the same *fraction* of whatever it has left in every interval, forever. Two traces at equal strength therefore have identical futures, whatever their ages, and Jost&rsquo;s law is simply false. Simon (1966) laid out the only two escapes.',
        },
        {
          t: 'levels',
          items: [
            { name: 'Escape 1: degree of learning changes the rate', body: 'If a higher degree of learning produces a slower rate of decay, the older trace — which had to be better learned to still be level with a fresh one — carries a slower exponential. The curves would then be exponential with different half-lives.' },
            { name: 'Escape 2: the rate slows with age', body: 'If the proportional rate of loss itself decreases as a trace ages, Jost’s law follows without any appeal to degree of learning. Forgetting functions are then curvilinear and not exponential — a power function, a logarithm, a hyperbolic-power or exponential-power function.' },
          ],
          caption: 'Wixted (2004) concludes that both may contribute, but that the effect of the passage of time is the dramatic one.',
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The classroom version of this mistake',
          text: 'The forgetting curve shown in most teacher-training slides is drawn as a single exponential and treated as universal. If it were exponential, spacing could only work by resetting the clock — and two pieces of knowledge you can currently recall equally well would be equally fragile. Jost says they are not, and the one you learned last term is the safer of the two.',
        },
      ],
    },
    {
      id: 'degree',
      title: 'The argument that is still open',
      blocks: [
        { t: 'mem-lab', viz: 'jost-degree' },
        {
          t: 'p',
          text: 'This is the point at which a guide usually tells you what the research says. There is no clean answer to give. Wixted reports that other data — his own with Ebbesen (1991) — show a barely detectable effect of degree of learning on the rate of forgetting, and that Anderson (2000), reviewing evidence of this kind, concluded that a higher degree of learning does not reliably produce slower forgetting. Wixted&rsquo;s own reading of the same evidence is that it does, though the effect is modest.',
        },
        {
          t: 'dodont',
          do: [
            'Treat overlearning as buying a higher starting point, which is certain',
            'Treat age of a trace as an independent asset: old knowledge you can still retrieve is sturdier than new knowledge you can retrieve equally well',
            'Design review around what is both old and still retrievable — it pays back more per minute',
          ],
          dont: [
            'Promise that drilling something harder today makes it decay more slowly, which is exactly the contested claim',
            'Infer from a single forgetting curve that all memories share its shape — aggregate curves hide a mixture of traces',
            'Use a performance measure near floor or ceiling and then reason about rates: Loftus (1985b) showed that a non-linear measurement scale can manufacture or hide a rate difference',
          ],
        },
      ],
    },
    {
      id: 'consolidation',
      title: 'What Wixted actually argues',
      blocks: [
        {
          t: 'p',
          text: 'Wixted&rsquo;s paper pairs Jost&rsquo;s law of forgetting with Ribot&rsquo;s (1881) law of retrograde amnesia — that brain injury damages recent memories more than old ones. Ribot&rsquo;s law is universally read as evidence that memories need time to consolidate. Wixted&rsquo;s claim is that Jost&rsquo;s law may be the same phenomenon seen in healthy memory: older traces are more fully consolidated and therefore less vulnerable, not to injury, but to the ordinary interference caused by new learning.',
        },
        {
          t: 'terms',
          items: [
            { term: 'Cue overload', def: 'The dominant account of interference: forgetting happens at retrieval, because a cue that once pointed to one thing now points to many. Real, and demonstrable (Watkins & Watkins, 1975).' },
            { term: 'Consolidation-based interference', def: 'Wixted’s alternative: new learning itself disrupts traces that are not yet consolidated, whether or not the new material shares any retrieval cue with the old. A storage phenomenon, not a retrieval one.' },
            { term: 'Degree of learning', def: 'How well something was learned at the outset. Affects the starting height of the curve, and possibly — the disputed point — its rate.' },
            { term: 'Proportional rate of loss', def: 'The percentage of current strength lost per unit time. Constant for an exponential; falling for every curve that satisfies Jost’s law.' },
          ],
        },
        {
          t: 'quote',
          text: 'A consolidation interpretation of Jost’s law implies an interference theory of forgetting that is altogether different from the cue-overload view that has dominated thinking in the field of psychology for decades.',
          by: 'Wixted (2004), abstract',
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'A competing explanation worth knowing',
          text: 'Sikström (1999, 2002) argues that aggregate forgetting functions slow down for a boring reason: the traces that decay fast are already gone, so an old curve is made of survivors. On that account Jost’s law is real but tells you about the composition of the set rather than about any individual memory. Wixted discusses it; it has not been settled.',
        },
      ],
    },
    {
      id: 'teaching',
      title: 'What a teacher does with this',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: 'Stop treating last term as spent', body: 'A fact from September that a student can still recall in January is in better condition than one taught in January that they can recall equally well. Revisiting the old one is cheap and it is also the one that will survive the summer.' },
            { title: 'Separate "can they do it" from "will it last"', body: 'Current performance cannot distinguish a fragile new trace from a durable old one. Only the history can. Keep a record of when something was first taught, not only of the last score.' },
            { title: 'Expect the gap to widen without doing anything', body: 'Two students at the same mark, one of whom met the material a year ago, are not equally placed for a terminal exam. The law predicts the older learner holds on longer, with no further teaching.' },
            { title: 'Treat new learning as a hazard to recent learning', body: 'On Wixted’s consolidation reading, what you teach on Tuesday interferes with Monday’s material whether or not the two topics share any cues. That is an argument for spacing the introduction of genuinely new material, not merely for spacing its review.' },
          ],
        },
        { t: 'p', text: 'The rest of the forgetting picture — storage versus retrieval strength, the testing effect, and interference — is in [Memory: encoding, storage and retrieval](@teaching/theories/memory) and [Desirable difficulties](@teaching/theories/desirable-difficulties).' },
      ],
    },
  ],
  sources: [
    'Jost, A. (1897). Die Assoziationsfestigkeit in ihrer Abhängigkeit von der Verteilung der Wiederholungen. Zeitschrift für Psychologie, 14, 436–472.',
    'Wixted, J. T. (2004). On common ground: Jost’s (1897) law of forgetting and Ribot’s (1881) law of retrograde amnesia. Psychological Review, 111(4), 864–879.',
    'Slamecka, N. J. & McElree, B. (1983). Normal forgetting of verbal lists as a function of their degree of learning. Journal of Experimental Psychology: Learning, Memory, and Cognition, 9, 384–397.',
    'Simon, H. A. (1966). A note on Jost’s law and exponential forgetting. Psychometrika, 31, 505–506.',
    'Youtz, A. C. (1941). An experimental evaluation of Jost’s laws. Psychological Monographs, 53(1).',
    'Loftus, G. R. (1985b). Evaluating forgetting curves. Journal of Experimental Psychology: Learning, Memory, and Cognition, 11, 397–406.',
  ],
  related: ['teaching/theories/memory', 'teaching/theories/desirable-difficulties', 'teaching/theories/retrieval-induced-forgetting'],
}

export default guide
