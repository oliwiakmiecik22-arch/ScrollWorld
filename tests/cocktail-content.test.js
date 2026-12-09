import test from 'node:test';
import assert from 'node:assert/strict';
import { cocktailContent } from '../src/cocktailContent.js';
test('all eight original chapters provide readable story and recipe data in film order', () => {
  assert.deepEqual(cocktailContent.map(c => c.id), ['negroni','dirty-martini','margarita','mai-tai','manhattan','espresso-martini','old-fashioned','french-75']);
  for (const chapter of cocktailContent) {
    assert.ok(chapter.history && chapter.preparation && chapter.garnish, chapter.id);
    assert.ok(chapter.ingredients.length > 0, chapter.id);
    assert.ok(chapter.ingredients.every(([quantity, ingredient]) => quantity && ingredient), chapter.id);
  }
  assert.ok(cocktailContent.every((c, i, all) => i === 0 || c.descentStart > all[i - 1].descentStart));
});
