import Anthropic from '@anthropic-ai/sdk'

/**
 * With our own Anthropic key, call Anthropic directly. Netlify (netlify dev and
 * deploys with AI Gateway on) points the SDK at its gateway through
 * ANTHROPIC_BASE_URL, which answers 401 for a key that is not its own and may not
 * carry the newest models.
 *
 * Refuses inside a Claude Code session (it sets CLAUDECODE=1 in every shell it
 * starts): conversions asked of Claude Code are done by hand, never on the owner's
 * paid key. The site's own users are unaffected, as Netlify never sets it.
 */
export function assertNotClaudeCode(): void {
  if (process.env.CLAUDECODE) {
    throw new Error('Paid AI API calls are blocked inside Claude Code. Do the conversion in-session instead.')
  }
}

export function anthropic(opts: { maxRetries?: number } = {}): Anthropic {
  assertNotClaudeCode()
  // CLAUDE_API_KEY first: Netlify swaps ANTHROPIC_API_KEY for its gateway token.
  const key = [process.env.CLAUDE_API_KEY, process.env.ANTHROPIC_API_KEY].find((k) => k?.startsWith('sk-ant-'))
  return key ? new Anthropic({ ...opts, apiKey: key, baseURL: 'https://api.anthropic.com' }) : new Anthropic(opts)
}
