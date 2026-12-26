import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {advise,guideIndex} from './src/advisor.js'
const ctx={window:{}}
runInNewContext(readFileSync('public/config.js','utf8'),ctx)
const catalog=ctx.window.DMG.services
const ask=(q,prev)=>advise(q,prev,catalog)
const cases=[
 ['ACV pour un produit','I want to compare two bottles','ACV de trois variantes'],
 ['one site scope 1 and 2','bilan carbone scope 3','we have two factories'],
 ['PCF sortie usine','product carbon footprint through end of life','PCF for three variants'],
 ['Diagnostic EPD','Prepare an EPD','EPD de gamme']
]
cases.forEach((row,service)=>row.forEach((q,plan)=>test(q,()=>{
 const result=ask(q)
 assert.deepEqual(result,{kind:'plan',service,plan})
 assert.deepEqual(ask('How much?',result),result)
 assert.equal(ask('What is included?',result).kind,'details')
})))
test('follow-ups retain PCF and EPD context and map to the correct records',()=>{
 for (const [topic,service] of [['PCF',2],['EPD',3]]){
 const first=ask(topic)
 assert.equal(first.kind,'menu')
 const next=ask('three variants',first)
 assert.equal(next.service,service)
 assert.equal(next.plan,2)
 assert.equal(guideIndex[ask('Documents',next).service],service===2?3:2)
 }
})
test('asks for clarification or a custom quote for ambiguous or larger requests',()=>{
 assert.equal(ask('how much?').kind,'all')
 assert.equal(ask('bonjour').kind,'clarify')
 assert.equal(ask('bilan carbone 5 sites').kind,'custom')
 assert.equal(ask('ACV avec fin de vie').kind,'custom')
 assert.equal(ask('not an EPD').kind,'clarify')
})
