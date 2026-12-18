import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
const root=resolve(dirname(fileURLToPath(import.meta.url)), '..');
const content=readFileSync(resolve(root,'lib/content.ts'),'utf8');
const site=readFileSync(resolve(root,'app/SiteApp.tsx'),'utf8');
function specials(){const match=content.match(/export const saturdayPrices = \{ hallacas: (\d+), pasteles: (\d+), arabes: (\d+) \} as const;/);assert.ok(match,'shared Saturday prices exist');return {hallacas:+match[1],pasteles:+match[2],arabes:+match[3]}}
test('approved Saturday prices',()=>{assert.deepEqual(specials(),{hallacas:70000,pasteles:85000,arabes:35000})});
test('main Shop and Saturday use the shared product prices',()=>{
 assert.match(content,/id: "hallacas", category: "especiales"/);
 assert.match(content,/id: "empanadas-arabes", category: "especiales"/);
 assert.match(content,/price: saturdayPrices\.hallacas, units: "10 und"/);
 assert.match(content,/price: saturdayPrices\.arabes, units: "1 paquete"/);
 assert.match(site,/formatCop\(saturdayPrices\.arabes\)/);
 assert.match(site,/currentPrice = type === t\.specials\.hallaca \? saturdayPrices\.hallacas : type === t\.specials\.arabes \? saturdayPrices\.arabes : saturdayPrices\.pasteles/);
});
test('real product photos are included',()=>{
 const images=['empanadas-arabes-cocidas.webp','empanadas-arabes-empaque.webp','empanadas-arabes-crudas-bandeja.webp','empanadas-arabes-crudas-detalle.webp','empanadas-arabes-crudas-variedad.webp'];
 for (const f of images) assert.ok(existsSync(resolve(root,'public/assets/products',f)),`missing ${f}`);
});
test('mixed order arithmetic uses latest price',()=>{
 const {hallacas,arabes}=specials();
 assert.equal(2*hallacas+arabes,175000);
});
