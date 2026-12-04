import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { ExerciseItem, Lesson } from '../types';

// Kiểm tra bài tập đọc hiểu (bài khoá) và luyện ngữ pháp (thẻ ngữ pháp)
const strip = (x: string) => x.replace(/[。？！，、：；“”\s]/g, '');
function check(q: ExerciseItem) {
  switch (q.kind) {
    case 'choice': expect(q.answer).toBeGreaterThanOrEqual(0); expect(q.answer).toBeLessThan(q.options.length); expect(new Set(q.options).size, q.id).toBe(q.options.length); break;
    case 'fill': expect(q.sentence, q.id).toContain('___'); expect(q.bank, q.id).toContain(q.answer); break;
    case 'reorder': for (const a of q.answers) expect([...strip(a)].sort().join(''), q.id).toBe([...strip(q.tiles.join(''))].sort().join('')); break;
    case 'matchQA': expect(q.pairs.length, q.id).toBeGreaterThanOrEqual(2); break;
    case 'judge': expect(typeof q.answer).toBe('boolean'); break;
  }
}
for (const lv of readdirSync('src/data')) {
  let files: string[] = [];
  try { files = readdirSync(`src/data/${lv}`).filter((f) => /^lesson-\d+\.json$/.test(f)); } catch { continue; }
  describe(`luyện tập ${lv}`, () => {
    for (const f of files) {
      const l: Lesson = JSON.parse(readFileSync(`src/data/${lv}/${f}`, 'utf8'));
      it(f, () => {
        const ids = new Set<string>();
        for (const t of l.texts) {
          for (const q of t.practice ?? []) { check(q); expect(ids.has(q.id), q.id).toBe(false); ids.add(q.id); }
          if (t.practice) { expect(t.practice.length, t.id).toBeGreaterThanOrEqual(5); expect(t.practice.length, t.id).toBeLessThanOrEqual(10); }
          for (const g of t.grammar ?? []) {
            for (const q of g.practice ?? []) { check(q); expect(ids.has(q.id), q.id).toBe(false); ids.add(q.id); }
            if (g.practice) { expect(g.practice.length, g.id).toBeGreaterThanOrEqual(10); expect(new Set(g.practice.map((q) => q.kind)).size, g.id).toBeGreaterThanOrEqual(3); }
          }
        }
      });
    }
  });
}
