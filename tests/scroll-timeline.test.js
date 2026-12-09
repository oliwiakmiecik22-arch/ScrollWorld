import test from 'node:test';
import assert from 'node:assert/strict';
import { cocktailContent } from '../src/cocktailContent.js';
import { timeAtProgress } from '../src/scrollTimeline.js';
test('scroll progresses continuously through all original chapter markers', () => {
  assert.equal(timeAtProgress(0), 0);
  assert.equal(timeAtProgress(1), 81);
  assert.equal(timeAtProgress(-1), 0);
  assert.equal(timeAtProgress(2), 81);
  for (const chapter of cocktailContent) {
    const progress = chapter.descentStart / 81;
    assert.ok(timeAtProgress(progress - 0.001) < chapter.descentStart);
    assert.ok(Math.abs(timeAtProgress(progress) - chapter.descentStart) < 0.00001);
    assert.ok(timeAtProgress(progress + 0.001) > chapter.descentStart);
  }
});
