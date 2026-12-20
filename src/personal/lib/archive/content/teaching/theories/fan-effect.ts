import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Learn one fact about a person and you can confirm it quickly. Learn three and every one of them takes longer to confirm, including the first. John Anderson demonstrated this in 1974, and it has been replicated across paradigms and materials ever since. It is the most awkward finding in the psychology of expertise, because it says that knowledge has a retrieval cost that grows with the knowledge — and it comes with equations precise enough to predict the slowdown in milliseconds.',
  nutshell: [
    'The **fan** of a concept is the number of facts attached to it. Response time rises with the fan, for both true probes and false ones.',
    'In ACT-R the cause is dilution: activation spreads from a concept to its facts, and **each new fact takes strength from the others**.',
    'Associative strength is \\(S_{ji} = S - \\ln(n_j)\\) — **logarithmic**, so the first extra fact hurts far more than the sixth.',
    'Retrieval latency is \\(T = F e^{-A}\\), where \\(A\\) is the activation of the fact being retrieved.',
    'The rival account is **mental models** (Radvansky &amp; Zacks): facts organised into one situation model should show no fan effect for the organising dimension.',
    'Sohn, Anderson, Reder and Goode (2004) tested the two directly and found **the attended dimension produces the LARGER fan effect** — the opposite of the mental-model prediction.',
  ],
  sections: [
    {
      id: 'the-finding',
      title: 'The finding',
      blocks: [
        {
          t: 'p',
          text: 'In the standard paradigm, participants memorise arbitrary person&ndash;location sentences — *the lawyer is in the park* — constructed so that one, two or three facts are known about each person and each location. They are then asked to recognise studied pairs (targets) and reject recombined ones (foils). Latency rises with the fan of the probe, and the effect holds for both targets and foils.',
        },
        {
          t: 'p',
          text: 'Sohn et al. (2004) taught 28 such facts and tested 168 targets and 168 foils. In their person-focus group, mean target latency ran from 1,110 ms at fan 1 on both dimensions to 1,508 ms at fan 3 on both: close to four hundred milliseconds of pure interference, caused by nothing but knowing more.',
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'Why this is not just "more to search"',
          text: 'The effect appears on foils too. Rejecting "the lawyer is in the stadium" is slower when the lawyer has three facts attached, even though no studied fact matches the probe at all. A pure serial-search account struggles with that; a strength-dilution account does not.',
        },
      ],
    },
    {
      id: 'network',
      title: 'The mechanism',
      lead: 'Add facts to either node and watch the links thin out. Link thickness is the associative strength the equation gives.',
      blocks: [
        { t: 'mem-lab', viz: 'fan-network' },
        {
          t: 'math',
          tex: 'A_i = B_i + \\sum_j W_j S_{ji}',
          caption: 'Activation of fact i: its base-level activation, plus the activation spread from each source concept j, weighted by the attention W given to that source.',
        },
        {
          t: 'math',
          tex: 'S_{ji} = S - \\ln(n_j)',
          caption: 'Associative strength from concept j to fact i, where n is the number of facts attached to j. S is estimated from data.',
        },
        {
          t: 'math',
          tex: 'T = F\\,e^{-A}',
          caption: 'Retrieval latency. Activation enters the exponent, so small losses of activation produce large losses of speed.',
        },
        {
          t: 'p',
          text: 'The attentional weights \\(W_j\\) sum to one across the sources present in the probe. In these experiments the sources are the person, the location and the preposition, so 0.667 is shared between the two dimensions that carry a fan. How that 0.667 is split turns out to be the crux of the theoretical argument.',
        },
      ],
    },
    {
      id: 'model',
      title: 'Run the published model',
      lead: 'The fitted parameters are from Sohn et al. (2004), Table 3; the observed latencies are their Table 1. Compare prediction with data.',
      blocks: [
        { t: 'mem-lab', viz: 'fan-model' },
        {
          t: 'p',
          text: 'The fit is good: χ²(31) = 38.78, p &gt; .1, across 36 observations with five estimated parameters. The theoretically interesting part is the attentional weights. Fitting them freely gives 0.398 to the attended dimension and 0.269 to the other. Forcing them equal at 0.334 makes the fit significantly worse, χ²(32) = 48.78, p &lt; .05.',
        },
      ],
    },
    {
      id: 'debate',
      title: 'The argument with mental models',
      blocks: [
        {
          t: 'p',
          text: 'Radvansky and Zacks (1991) proposed that facts are not stored as isolated associations but organised into situation models, and that the fan effect appears only for the **non-organising** dimension. With object&ndash;location pairs, a location can hold many objects but an object can only be in one place, so locations organise the models — and indeed their location fan effect was smaller than their object fan effect. Radvansky, Spieler and Zacks (1993) extended the argument: with small locations, person-based models form instead, and the pattern reverses accordingly.',
        },
        {
          t: 'p',
          text: 'The two theories had been attributing the same data to opposite causes: for the mental-model account the organising dimension shows the *smaller* effect; for ACT-R, the dimension given more attentional weight shows the *larger* one. In every earlier study, which dimension organised the material had been inferred from the results rather than manipulated.',
        },
        {
          t: 'steps',
          items: [
            { title: 'Manipulate the organising dimension directly', body: 'One group was taught the same 28 facts with person-anchored questions only, and told to organise them into person models ("the lawyer was in the airport, the stadium and the classroom"). The other got location-anchored questions only.' },
            { title: 'Take the fan slope for each dimension', body: 'The mean latency increase per added association on the focused dimension, and on the non-focused one.' },
            { title: 'Read off the contradiction', body: 'Person-focus group: focused 98 ms per association, non-focused 63 ms, t(18) = 2.59, p < .05. Location-focus group: focused 118 ms, non-focused 73 ms, t(16) = 2.80, p < .05. The attended dimension costs more, both times.' },
          ],
        },
        {
          t: 'quote',
          text: 'The fan effect of the focused dimension was significantly greater, which is inconsistent with the mental-model theory.',
          by: 'Sohn, Anderson, Reder & Goode (2004)',
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'The honest version of the result',
          text: 'This does not retire mental models, which remain successful in reasoning, spatial thinking and text comprehension. It retires one specific application of them: the claim that organising facts into a single model is what removes the fan effect. The authors’ own reading of Radvansky and Zacks is that the object dimension was the attended one, not that the location dimension was the organising one.',
        },
      ],
    },
    {
      id: 'teaching',
      title: 'What a teacher does with this',
      blocks: [
        {
          t: 'p',
          text: 'The fan effect is a finding about **arbitrary** associations — facts with no internal reason to go together. That is the first and most important qualification, and it is also the honest description of a great deal of what gets memorised for examinations: dates to events, terms to definitions, symbols to meanings, cases to rulings.',
        },
        {
          t: 'dodont',
          do: [
            'Give facts a reason to cohere. Material a learner can see the structure of does not fan in the same way, because the fact is reached through the structure rather than through a loaded node',
            'Expect, and plan for, the slowdown when a topic has many near-identical facts hanging off one term',
            'Use the logarithm: the jump from knowing one thing to knowing two is the expensive one. Introducing a second meaning for a symbol costs more than the fifth',
            'Treat fluency loss in a knowledgeable student as a predictable consequence of their knowledge, not as a sign they have not revised',
          ],
          dont: [
            'Conclude that knowing less is better. The fan effect is about retrieval speed for arbitrary facts, not about understanding',
            'Attach many unrelated facts to the same mnemonic hook — that hook is a high-fan node by construction',
            'Read a slow answer in an expert as hesitation or doubt',
            'Assume integration is free: making facts cohere is a design task, and the research is clear that merely telling students to organise them is not the same thing',
          ],
        },
        {
          t: 'p',
          text: 'There is a close relative on the next shelf: in [retrieval-induced forgetting](@teaching/theories/retrieval-induced-forgetting), practising some members of a set impairs the others — and integration is the protective factor there too. The two findings are usually taught apart and are pointing at the same structural fact about memory: what you know about a thing competes with everything else you know about that thing.',
        },
      ],
    },
  ],
  sources: [
    'Anderson, J. R. (1974). Retrieval of propositional information from long-term memory. Cognitive Psychology, 6, 451–474.',
    'Sohn, M.-H., Anderson, J. R., Reder, L. M. & Goode, A. (2004). Differential fan effect and attentional focus. Psychonomic Bulletin & Review, 11(4), 729–734.',
    'Anderson, J. R. & Reder, L. M. (1999). The fan effect: new results and new theories. Journal of Experimental Psychology: General, 128, 186–197.',
    'Radvansky, G. A. & Zacks, R. T. (1991). Mental models and the fan effect. Journal of Experimental Psychology: Learning, Memory, and Cognition, 17, 940–953.',
    'Radvansky, G. A., Spieler, D. H. & Zacks, R. T. (1993). Mental model organization. Journal of Experimental Psychology: Learning, Memory, and Cognition.',
    'Anderson, J. R. & Lebiere, C. (1998). The Atomic Components of Thought.',
  ],
  related: ['teaching/theories/retrieval-induced-forgetting', 'teaching/theories/memory', 'teaching/theories/expertise'],
}

export default guide
