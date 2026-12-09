import { cocktailContent } from './cocktailContent.js';
export const MASTER_DURATION = 81;
export function chapterProgress(index) {
  const chapter = cocktailContent[index];
  return chapter ? chapter.heroPeak / MASTER_DURATION : null;
}
