import test from 'node:test';
import assert from 'node:assert/strict';
import { cocktailContent } from '../src/cocktailContent.js';
import { timeAtProgress, nextSeekTime } from '../src/scrollTimeline.js';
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

test('smoothed video seeking advances in either direction without overshooting', () => {
  const forward = nextSeekTime(0, 40, 40);
  assert.ok(forward > 0 && forward < 40);
  const backward = nextSeekTime(40, 0, 40);
  assert.ok(backward > 0 && backward < 40);
  assert.equal(nextSeekTime(1, 1.001, 40), 1.001);
  assert.ok(nextSeekTime(0, 100, 40) < 80.9583);
});
test('a sequence of seek steps approaches the most recent target', () => {
  let time = 0;
  for (let i=0;i<50;i++) time = nextSeekTime(time, 50, 40);
  assert.equal(time, 50);
  for (let i=0;i<50;i++) time = nextSeekTime(time, 10, 40);
  assert.equal(time, 10);
});
