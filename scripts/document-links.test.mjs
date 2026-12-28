import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('起動手順は対象、DB区分とprofile、capabilityの順に並ぶ', () => {
  const steps = read('docs/README_activation.md').match(/^## \d+\. .+$/gm);
  assert.equal(steps.length, 3);
  assert.match(steps[0], /^## 1\. .*対象/);
  assert.match(steps[1], /^## 2\. .*DB区分.*profile/);
  assert.match(steps[2], /^## 3\. .*capability/);
});

for (const path of ['templates/audit-report.html', 'examples/audit-report.example.html']) {
  test(path + ' の判断一覧から各カードへ移動して一覧に戻れる', () => {
    const html = read(path);
    const list = html.match(/<section\b[^>]*\sid="([^"]+)"[^>]*>\s*<h2[^>]*>判断の一覧と持ち出し<\/h2>([\s\S]*?)<\/section>/);
    assert.ok(list);
    const links = [...list[2].matchAll(/href="#(finding-[^"]+)"/g)];
    const cards = [...html.matchAll(/<article\b[^>]*\sid="(finding-[^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
    assert.ok(cards.length > 0);
    assert.deepEqual(links.map(m => m[1]).sort(), cards.map(m => m[1]).sort());
    const back = cards.map(m => m[2].match(/href="#([^"]+)">判断の一覧へ戻る<\/a>/)?.[1]);
    assert.deepEqual(back, cards.map(() => list[1]));
  });
}
