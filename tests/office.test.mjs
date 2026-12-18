import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {checkout} from '../lib/checkout.ts'
import {straightLineKm} from '../lib/delivery-location.ts'
import {deliveryFee} from '../lib/content.ts'
test('public modules contain no costing model or recipe methods',()=>{
 for(const file of ['lib/cocina.ts','app/CocinaApp.tsx','app/api/cocina-settings/route.ts'])assert.doesNotMatch(readFileSync(file,'utf8'),/baseGroceryCost|groceryMarkup|ingredient_prices|mealCosts|meal\.steps|chefNote/)
})
test('delivery origin and fee thresholds',()=>{
 assert.equal(straightLineKm(10.42619,-75.53576),0)
 assert.deepEqual([2.5,2.6,4.3,4.4].map(deliveryFee),[7000,9430,9430,11860])
})
test('failed requests never navigate and retries carry the same key and bilingual reference',async()=>{
 const requests=[],urls=[],alerts=[],cache=new Map()
 globalThis.sessionStorage={getItem:k=>cache.get(k),setItem:(k,v)=>cache.set(k,v)}
 globalThis.window={location:{assign:u=>urls.push(decodeURIComponent(u))}}
 globalThis.alert=v=>alerts.push(v)
 globalThis.fetch=async(_,o)=>{requests.push(o.headers['Idempotency-Key']);return Response.json({ref:'MC-AB1234567890'},{status:requests.length===1?503:200})}
 await checkout('test','es',{a:1})
 assert.equal(alerts.length,1);assert.equal(urls.length,0)
 await checkout('test','es',{a:1});await checkout('test','en',{a:2})
 assert.equal(requests[0],requests[1]);assert.notEqual(requests[1],requests[2])
 assert.match(urls[0],/Solicitud pendiente · MC-AB1234567890/)
 assert.match(urls[1],/Pending request · MC-AB1234567890/)
})
