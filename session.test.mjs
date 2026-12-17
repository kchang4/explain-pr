import {test} from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {spawn} from 'node:child_process'
import {start} from './serve.mjs'
import data from './example.json' with {type:'json'}

test('requires Jira',()=>assert.throws(()=>start({...data,jira:[]})))
test('isolates the lesson and keeps one Claude stream for follow-ups',async t=>{
  let count=0
  const server=start(data,()=>{
    count++
    return spawn(process.execPath,['-e',`
      let turn=0
      require('readline').createInterface({input:process.stdin}).on('line',line=>{
        const input=JSON.parse(JSON.parse(line).message.content)
        console.log(JSON.stringify({type:'result',result:[++turn,input.lesson?.title,input.selection,input.question]}))
      })
    `])
  })
  t.after(()=>server.close())
  const [url]=await once(server,'ready')
  const {origin,hash}=new URL(url)
  const headers={origin,authorization:'Bearer '+hash.slice(1)}
  const post=(path,h,body)=>fetch(origin+'/'+path,{method:'POST',headers:h,body:JSON.stringify(body)})
  assert.equal((await post('lesson',{origin})).status,403)
  assert.equal((await post('lesson',{...headers,origin:'https://example.org'})).status,403)
  for(const i of [1,2]){
    const r=await post('ask',headers,{selection:'receipt',question:'why?'})
    assert.deepEqual((await r.json()).answer,[i,i===1?data.title:null,'receipt','why?'])
  }
  assert.equal(count,1)
})

test('rejects ambiguous steps and dangling change references',()=>{
  const bad=structuredClone(data)
  bad.steps[1].id=bad.steps[0].id
  assert.throws(()=>start(bad),/mapping/)
  assert.throws(()=>start({...data,changes:[{...data.changes[0],steps:['missing']}]}),/mapping/)
})
