/**
 * Slack channel names and IDs never contain commas or whitespace, so splitting on them is safe.
 * A channel given once by name and once by ID still posts twice: telling those apart takes a Slack
 * API call.
 */
export function parseChannels(raw: string): string[] {
  const seen = new Set<string>();
  const channels: string[] = [];
  for (const channel of raw.split(/[\s,]+/)) {
    if (channel === '' || channel === '#') {
      continue;
    }
    const key = channel.replace(/^#/, '').toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      channels.push(channel);
    }
  }

  if (channels.length === 0) {
    throw new Error('slackChannel must name at least one channel.');
  }
  return channels;
}
