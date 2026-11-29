import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Two countries ran the boldest experiments in treating schooling as a market: Chile, which introduced nationwide vouchers under Pinochet in 1981, and Sweden, which in 1992 allowed for-profit free schools funded by public vouchers. Four decades of Chilean data and three of Swedish data make this the best evidence available on what competition does to a school system.',
  nutshell: [
    'The theory: **parental choice plus funding that follows the child** forces schools to improve or close.',
    'Chile: large **growth in private provision**, strong **sorting by social class**, modest or unclear average gains, and mass protests that led to major reform from 2015.',
    'Sweden: rapid growth of free schools, **falling PISA results** for two decades, rising segregation, and a widely reported problem of **grade inflation** as schools compete.',
    'Neither case shows the predicted large average improvement; both show **sorting effects** that are easier to produce than quality.',
    'What does seem to matter: **information, admissions rules and funding weights** — the design details, not choice in the abstract.',
  ],
  sections: [
    {
      id: 'chile',
      title: 'Chile: vouchers since 1981',
      blocks: [
        { t: 'p', text: 'Chile moved to a universal flat-rate voucher, with municipal schools and subsidised private schools competing for the same per-pupil payment, and private schools initially allowed to charge top-up fees and to select pupils. Private subsidised enrolment grew from a small minority to around half of all students.' },
        {
          t: 'table',
          head: ['Outcome', 'What the research found'],
          rows: [
            ['Average attainment', 'No clear national improvement attributable to the voucher reform; Hsieh and Urquiola found gains in private share but not in average scores'],
            ['Sorting', 'Strong: higher-income and higher-attaining pupils concentrated in private subsidised schools, with cream-skimming through fees and selection'],
            ['Segregation', 'Among the highest in the OECD on measures of social segregation between schools'],
            ['Competition effects', 'Where found, small and concentrated in urban areas with real choice; rural areas had no market'],
            ['Later reforms', 'The 2015 Inclusion Law phased out top-up fees, banned selection and barred profit-making in voucher schools, after sustained student protests from 2006 and 2011'],
          ],
        },
        { t: 'callout', tone: 'note', title: 'The preferential voucher', text: 'From 2008 Chile introduced a higher-value voucher for disadvantaged pupils, with accountability conditions attached. Evaluations of this targeted weighting are more positive than those of the flat voucher — evidence that the design, not the mechanism, carries the result.' },
      ],
    },
    {
      id: 'sweden',
      title: 'Sweden: free schools since 1992',
      blocks: [
        { t: 'p', text: 'Sweden allowed independent providers, including for-profit companies, to open schools funded by the same per-pupil payment as municipal schools, with no top-up fees and open admission by queue. It was, on paper, a better-designed market than Chile’s. Free school enrolment grew to around a fifth of upper secondary students, and Sweden’s PISA scores fell steadily from 2000 to 2012 before partially recovering and then falling again in 2022.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Did free schools cause the decline?', body: 'Contested. Most economists find the direct competition effect on results small, positive or null; the decline coincided with wider changes including decentralisation, curriculum reform and immigration shifts.' },
            { title: 'Grade inflation', body: 'Better documented: schools set their own grades against national criteria, and independent schools award higher grades than national test performance supports. Competition on grades is competition on a measure, not on learning.' },
            { title: 'Segregation', body: 'Increased between schools, particularly in cities, as queue-based admissions advantaged informed and organised families.' },
            { title: 'Profit extraction', body: 'A persistent political issue: large listed companies operating school chains, with debate about whether surpluses come from efficiency or from thinner staffing and fewer qualified teachers.' },
            { title: 'What improved', body: 'Choice itself is popular; some innovative schools exist; provision expanded quickly where demand grew.' },
            { title: 'Policy direction', body: 'Sweden has tightened rules on admissions queues, grading and ownership, and the political consensus of the 1990s has broken down.' },
          ],
        },
      ],
    },
    {
      id: 'why',
      title: 'Why markets behave differently in schooling',
      blocks: [
        {
          t: 'levels',
          caption: 'Each condition for a functioning market is weak or absent in schooling.',
          items: [
            { name: 'Information', body: 'Quality is hard to observe. Parents use proxies — raw results, intake, reputation — which mostly measure who attends rather than what the school adds.' },
            { name: 'Entry and exit', body: 'Opening a school is slow and closing one is politically brutal. Bad schools persist; good ones cannot expand quickly.' },
            { name: 'The product is co-produced', body: 'A school’s results depend on its pupils. The cheapest route to better results is a better intake, not better teaching.' },
            { name: 'Choice is unequal', body: 'Transport, information, time and confidence are unequally distributed, so choice is exercised most by those already advantaged.' },
            { name: 'Measurement drives behaviour', body: 'Whatever is published becomes the competitive field: grades, test scores, prospectuses. Competition improves the measure first.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The honest summary', text: 'The evidence does not show that choice destroys systems, nor that it transforms them. It shows that the design — admissions rules, funding weights, fee rules, published information and accountability — determines whether choice produces improvement or sorting, and that sorting is the easier outcome to produce.' },
      ],
    },
    {
      id: 'elsewhere',
      title: 'Comparisons worth knowing',
      blocks: [
        {
          t: 'table',
          head: ['System', 'Design', 'Broad finding'],
          rows: [
            ['Netherlands', 'A century of state-funded religious and independent schools with strict regulation and weighted funding', 'High performance and relatively high segregation; the oldest functioning model'],
            ['US charter schools', 'Varied by state; lottery admission in oversubscribed schools', 'Average effects near zero; large positive effects for some urban “no excuses” networks, negative for many online charters'],
            ['New Orleans', 'Near-total conversion to charters after Hurricane Katrina', 'Significant measured gains, with major caveats about displacement and comparison'],
            ['England academies', 'Conversion of schools to independent state-funded trusts', 'Positive effects for sponsored academies in the earliest, lowest-performing wave; small or null for later converters'],
          ],
        },
      ],
    },
  ],
  sources: [
    'Hsieh, C.-T. & Urquiola, M. (2006). The effects of generalized school choice on achievement and stratification: evidence from Chile. Journal of Public Economics.',
    'Böhlmark, A. & Lindahl, M. (2015). Independent schools and long-run educational outcomes: evidence from Sweden. Economica.',
    'Vlachos, J. (2010 onwards). Work on grade inflation and competition in Swedish schools.',
    'CREDO (2013, 2023). National charter school study. Stanford University.',
  ],
  related: ['teaching/concepts/equity-and-meritocracy', 'teaching/case-studies/michaela-and-no-excuses', 'teaching/case-studies/finland', 'teaching/concepts/streaming-and-tracking'],
}

export default guide
