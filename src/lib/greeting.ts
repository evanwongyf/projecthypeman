/**
 * What a parent message opens with: "Hi Jude's mum", "Hi Benedict's grandma".
 * The relation on the student's contact is free text (Mother, Mummy, Ah Ma,
 * Step-father…), so it is matched loosely, most specific first.
 */
const KIN: [RegExp, string][] = [
  [/step.?(mother|mum|mom)/i, 'stepmum'],
  [/step.?(father|dad)/i, 'stepdad'],
  [/grand.?mother|grandma|granny|nanny|nana|\bah ?ma\b|\bnai ?nai\b|\bpo ?po\b|\bama\b/i, 'grandma'],
  [/grand.?father|grandpa|granddad|grandad|\bah ?gong\b|\bye ?ye\b|\bgong ?gong\b/i, 'grandpa'],
  [/mother|\bmum|\bmom|mummy|mommy|\bmama\b|\bma\b/i, 'mum'],
  [/father|\bdad|daddy|\bpapa\b|\bpa\b/i, 'dad'],
  [/sister|\bjie/i, 'sister'],
  [/brother|\bge ?ge\b/i, 'brother'],
  [/aunt|auntie|aunty|\bayi\b/i, 'aunt'],
  [/uncle/i, 'uncle'],
  [/cousin/i, 'cousin'],
  [/guardian/i, 'guardian'],
  [/helper|maid|caregiver/i, 'caregiver'],
]

export function kinWord(relation: string | undefined): string | null {
  const r = relation?.trim()
  if (!r) return null
  for (const [re, word] of KIN) if (re.test(r)) return word
  return r.toLowerCase()
}

// Surnames that come first in a Chinese name: "Tan Wei Ling" is called Wei Ling.
const SURNAMES = new Set(
  'tan lim lee ng ong wong goh chua chan koh teo ang yeo tay ho low toh sim chong chia seah lau foo yap leong loh heng quek neo phua soh lai pang chew kwek chen wang zhang liu li huang wu zhou xu sun ma zhu hu guo he lin gao luo zheng liang xie song tang han feng deng cao peng zeng xiao tian dong pan yuan cai jiang yu du ye cheng wei su ding ren shen yao lu cui zhong khoo kok lum mok poh tung wee yong chiam chin choo chow eng hong kang kwan lam liew loo oh ow see tee thong yip'.split(' ')
)
const MALAY_FIRST = new Set(['muhammad', 'muhammed', 'mohamed', 'mohammad', 'mohammed', 'muhd', 'mohd', 'md', 'nur', 'nurul', 'siti'])

/**
 * The name a child is called by: the preferred name when set, otherwise a guess
 * from the full name. "Tan Wei Ling" → Wei Ling, "Benedict Goh" → Benedict,
 * "Muhammad Hafiz bin Ali" → Hafiz.
 */
export function callName(student: { fullName: string; preferredName?: string }): string {
  if (student.preferredName?.trim()) return student.preferredName.trim()
  const words = student.fullName.trim().split(/\s+/)
  const cut = words.findIndex((w, i) => i > 0 && /^(bin|binte|binti|s\/o|d\/o|a\/l|a\/p)$/i.test(w))
  const own = cut > 0 ? words.slice(0, cut) : words
  if (own.length >= 3 && SURNAMES.has(own[0].toLowerCase())) return own.slice(1).join(' ')
  if (own.length >= 2 && MALAY_FIRST.has(own[0].toLowerCase())) return own[1]
  return own[0] ?? student.fullName
}

/** "Hi Jude's mum"; with no relation, "Hi Mrs Tan". */
export function greetingFor(student: { fullName: string; preferredName?: string }, contact: { name: string; relation?: string }): string {
  const name = callName(student)
  const kin = kinWord(contact.relation)
  if (kin) return `Hi ${name}${/s$/i.test(name) ? "'" : "'s"} ${kin}`
  return `Hi ${contact.name.trim() || 'there'}`
}
