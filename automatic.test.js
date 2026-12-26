import test from 'node:test'
import assert from 'node:assert/strict'
import {allowAutomaticSearch,canSearch} from './src/retrieval.js'
import {publicPage,measure} from './src/carbon.js'
test('protect constrained connections and skip known requests',()=>{
 for(const connection of [{saveData:true},{metered:true},{type:'cellular'},{effectiveType:'3g'},{effectiveType:'slow-2g'}])assert.equal(allowAutomaticSearch({connection}),false)
 assert.equal(allowAutomaticSearch({onLine:false}),false)
 assert.equal(allowAutomaticSearch({deviceMemory:2}),false)
 assert.equal(allowAutomaticSearch({connection:{effectiveType:'4g',type:'wifi'}}),true)
 for(const q of ['I need an LCA','What is a product carbon footprint?','Merci beaucoup Pip'])assert.equal(canSearch(q,{kind:'menu'}),false)
})
test('badge excludes local addresses and private URL components',()=>{
 for(const u of ['file:///C:/Users/name/index.html','http://localhost:5173','http://192.168.1.3','http://[::1]','https://dev.local'])assert.equal(publicPage(u),null)
 assert.equal(publicPage('https://example.org/site/?client=42#contact'),'https://example.org/site/')
})
test('badge coalesces calls and validates cached data',async t=>{
 let calls=0
 let value
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:()=>value,setItem:(_,v)=>value=v}})
 t.after(()=>delete globalThis.localStorage)
 t.mock.method(globalThis,'fetch',async()=>{calls++;return {ok:true,json:async()=>({c:0.05,p:89})}})
 const url='https://example.org/'
 await Promise.all([measure(url),measure(url)])
 assert.equal((await measure(url)).p,89)
 assert.equal(calls,1)
 value=JSON.stringify({c:1,p:103,t:Date.now()})
 await measure(url)
 value=JSON.stringify({c:1,p:20,t:Date.now()-86400001})
 await measure(url)
 assert.equal(calls,3)
})
