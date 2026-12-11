// PreToolUse hook: stops Claude Code from spending the owner's paid AI API keys.
// Conversions asked of Claude Code are done in-session; the website keeps its API for users.
// Exit code 2 blocks the command and shows the reason to Claude.
let raw = ''
process.stdin.on('data', (c) => (raw += c))
process.stdin.on('end', () => {
  let cmd = ''
  try {
    cmd = JSON.parse(raw).tool_input?.command ?? ''
  } catch {
    process.exit(0)
  }
  const rules = [
    [/api\.anthropic\.com|api\.openai\.com|generativelanguage\.googleapis\.com/i, 'calls a paid AI API host'],
    [/\$\{?(env:)?(ANTHROPIC|CLAUDE|OPENAI)_API_KEY/i, 'uses a paid AI API key'],
    [/\b(tsx|node|npx|deno|bun)\b.*(psle-extract|av1[\\/]categorise)/i, 'runs a script that calls the paid AI API'],
  ]
  for (const [re, why] of rules) {
    if (re.test(cmd)) {
      process.stderr.write(
        `Blocked: this command ${why}. Never use the paid API from Claude Code; do the conversion in-session with local tools.\n`,
      )
      process.exit(2)
    }
  }
  process.exit(0)
})
