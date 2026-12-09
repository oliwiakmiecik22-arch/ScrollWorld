import test from 'node:test';
import assert from 'node:assert/strict';
import { cocktailContent } from '../src/cocktailContent.js';
import { chapterProgress } from '../src/archiveModel.js';
import { timeAtProgress } from '../src/scrollTimeline.js';
test('archive navigation targets each original hero frame in sequence', () => {
  const expected = [14.5, 25.25, 31.5, 37.25, 49.5, 56.5, 62.5, 69];
  assert.equal(cocktailContent.length, 8);
  for (const [index, time] of expected.entries()) {
    assert.ok(Math.abs(timeAtProgress(chapterProgress(index)) - time) < 1e-8);
    if(index) assert.ok(chapterProgress(index) > chapterProgress(index - 1));
  }
  assert.equal(chapterProgress(-1), null);
  assert.equal(chapterProgress(8), null);
});
