import assert from 'node:assert/strict';
import { test } from 'node:test';

import { parseChannels } from './channels.ts';

test('accepts a single channel, as before', () => {
  assert.deepEqual(parseChannels('#releases'), ['#releases']);
  assert.deepEqual(parseChannels('C0123ABCD'), ['C0123ABCD']);
});

test('splits on commas, whitespace and newlines', () => {
  assert.deepEqual(parseChannels('#a,#b'), ['#a', '#b']);
  assert.deepEqual(parseChannels('#a, #b'), ['#a', '#b']);
  assert.deepEqual(parseChannels('#a #b'), ['#a', '#b']);
  assert.deepEqual(parseChannels('#a\n#b\r\n#c\n'), ['#a', '#b', '#c']);
});

test('drops duplicates, ignoring case and a leading #', () => {
  assert.deepEqual(parseChannels('#releases, releases, #Releases, #other'), [
    '#releases',
    '#other',
  ]);
});

test('ignores empty entries', () => {
  assert.deepEqual(parseChannels(',#a,, ,#,#b,'), ['#a', '#b']);
});

test('rejects input with no channels', () => {
  for (const raw of ['', '   ', ',', '#', ' , # ,']) {
    assert.throws(() => parseChannels(raw), /at least one channel/, JSON.stringify(raw));
  }
});
