"""Give every TSS answer a reason. Idempotent: safe to run again.
- strips chapter/practice headings that leaked into explanations
- drops a leading 'Why:'
- moves reasons / mark schemes that were stuck inside the answer into the explanation
- fills the remaining gaps with written reasons
Run: python scripts/tss/reasons.py"""
import json, re, sys
F = 'src/data/tss-archive.json'
d = json.load(open(F, encoding='utf8'))
secs = d if isinstance(d, list) else d['sections']

LEAK = re.compile(r'\s*(Chapter \d+: [A-Za-z ]+?\s*)?(Practice \d+:|Passage [A-Z] \(Challenge\):).*$', re.S)
SCHEME = re.compile(r'\s(?=\(a\) 1 mark|Any TWO, 1 mark each)')

COMP = ("Why it scores well: it keeps to the topic and uses the pictures, has a clear beginning, problem, "
        "climax and ending, shows feelings through actions and dialogue, varies sentence openers, and keeps "
        "to the past tense throughout. Content is marked on relevance and development; Language on grammar, "
        "vocabulary, spelling and sentence variety.")
MAIL_FORMAL = ("Why it scores well: it states its purpose in the first lines, covers every point in the task with "
               "accurate details, and keeps a polite, formal tone (no slang or contractions) because the reader is an "
               "adult in charge. It ends with a courteous closing such as 'I look forward to your reply.'")
MAIL_FRIEND = ("Why it scores well: it covers every point in the task with accurate details (place, date, time, cost, "
               "transport), and uses a warm, informal tone because the reader is a friend: a friendly greeting, "
               "exclamations and a casual sign-off.")
MANUAL = {
 'T1-01-33': "We use 'the' because there is only one sun, so everyone knows which sun we mean.",
 'T1-02-69': "'Lamb' is the special word for a baby sheep, just as 'puppy' is for a baby dog. It begins with l, as the clue shows.",
 'T5-08-08': "To 'drag your feet' means to walk slowly because you do not want to go, so it shows Darren was unwilling.",
 'T5-08-19': "When your 'face fell', your expression suddenly turned sad, which shows Aisyah was disappointed.",
 'T5-08-24': "'Soggy' means soaked through and soft, which matches 'very wet and soft'.",
 'T6-11-01': "Why: Purpose, Audience and Context come from the task. Kai Xin writes to report a problem and ask for action, to an adult she does not know, so the tone must be formal.",
 'T6-11-02': "Why: A formal email avoids slang, short forms and extra punctuation ('Hey', 'u', 'wanna', 'lah', '!!!'). Polite requests use 'Could you please…' and full words.",
 'T6-11-03': "Why: Each point in the task must appear in the email, so the missing price and use of money must be added. The casual closing does not suit a teacher, so it becomes a polite formal one.",
 'T6-11-04': "Why: A subject line is short and states the purpose. When you do not know the reader's name you write 'Dear Sir/Madam' and close with 'Yours faithfully' and your full name.",
}
def text_of(q): return (q.get('text') or '').lower()

n = {'leak': 0, 'why': 0, 'dash': 0, 'scheme': 0, 'manual': 0, 'model': 0}
for s in secs:
    for q in s['questions']:
        e = (q.get('explanation') or '').strip()
        e2 = LEAK.sub('', e).strip()
        if e2 != e: n['leak'] += 1; e = e2
        if e.startswith('Why:'): e = e[4:].strip(); n['why'] += 1
        a = q['answer']
        if ' — ' in a and len(e) < 40:  # 'flew — reason' with only 'Also accept' as explanation
            a, why = a.split(' — ', 1); a = a.strip()
            e = (why.strip() + (' ' + e if e else '')).strip(); n['dash'] += 1
        if not e:
            m = SCHEME.search(a)
            if m: e = a[m.end():].strip(); a = a[:m.start()].strip(); n['scheme'] += 1
        if q['uid'] in MANUAL and (not e or len(e) < 40):
            e = MANUAL[q['uid']] + (' ' + e if e and e not in MANUAL[q['uid']] else ''); n['manual'] += 1
        if not e:
            t = text_of(q) + ' ' + a[:40].lower()
            if 'composition' in t: e = COMP
            elif 'hi ' in a[:6].lower() or 'friend' in t: e = MAIL_FRIEND
            elif 'email' in t: e = MAIL_FORMAL
            if e: n['model'] += 1
        q['answer'] = a; q['explanation'] = e
missing = [q['uid'] for s in secs for q in s['questions'] if len((q.get('explanation') or '').strip()) < 25]
json.dump(d, open(F, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print(n, 'still thin:', missing)
