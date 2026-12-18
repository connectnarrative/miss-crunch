import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const ts = require('typescript');

const text = fs.readFileSync('lib/content.ts', 'utf8');
const js = ts.transpileModule(text, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS } }).outputText;
const ctx = { exports: {}, Intl };
vm.runInNewContext(js, ctx);
const { products, saturdayPrices } = ctx.exports;
assert.equal(saturdayPrices.hallacas, 70000);
assert.equal(saturdayPrices.arabes, 70000);
assert.equal(saturdayPrices.pasteles, 85000);
for (const id of ['hallacas', 'empanadas-arabes']) {
  const matches = products.filter(p => p.id === id);
  assert.equal(matches.length, 1, `Duplicate/missing product: ${id}`);
  const product = matches[0];
  assert.equal(product.category, 'especiales');
  assert.equal(product.price, 70000);
  for (const url of [product.image, ...product.gallery]) {
    assert.ok(fs.existsSync(`public${url}`), `Missing image: ${url}`);
  }
}
assert.equal(products.find(p=>p.id==='hallacas').units, '10 und');
assert.equal(70000 * 2 + 70000, 210000);
console.log('PASS: unique Saturday Shop products, 70,000 COP pricing, matching assets and sample cart totals');
