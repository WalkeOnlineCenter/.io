import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {createHash,createHmac} from 'node:crypto';
import vm from 'node:vm';
import worker from '../worker/index.js';
const origin='https://worker.test', pages='https://walkeonlinecenter.github.io';
const hash=(value)=>createHash('sha256').update(value).digest('hex');
const request=(path,method='GET',data,from=pages,cookie='')=>new Request(origin+path,{method,headers:{Origin:from,Cookie:cookie,'Content-Type':'application/json'},...(data!==undefined?{body:JSON.stringify(data)}:{})});
const testcase={name:'Test account',phone:'0000000000',service:'आय प्रमाण पत्र',message:'Synthetic test'};
function openDb(migrate){
 const sql=new DatabaseSync(':memory:');
 for(const f of ['0000_initial.sql','0001_security.sql','0002_inquiry_address.sql','0003_admin_sessions.sql',...(migrate?['0005_case_tracking.sql']:[])]) sql.exec(readFileSync(new URL('../drizzle/'+f,import.meta.url),'utf8'));
 const DB={prepare(query){let args=[];return {bind(...a){args=a;return this},async first(){return sql.prepare(query).get(...args)||null},async run(){return {meta:{changes:Number(sql.prepare(query).run(...args).changes)}}},async all(){return {results:sql.prepare(query).all(...args)}}}}};
 return {sql,DB};
}
test('flag disabled keeps old inquiry behavior without the new database migration',async()=>{
 const {DB,sql}=openDb(false);
 try{const res=await worker.fetch(request('/api/inquire','POST',testcase),{DB});
 assert.deepEqual(await res.json(),{ok:true});
 assert.equal((await worker.fetch(request('/api/track','POST',{code:'a'.repeat(40)}),{DB})).status,503);
 assert.equal((await worker.fetch(request('/webhook/whatsapp'),{DB})).status,404);}
 finally{sql.close()}
});
test('customer receipt, private lookup, protected status change and no PII in status',async()=>{
 const {DB,sql}=openDb(true);const env={DB,STATUS_TRACKING:'1'};
 const adminToken='b'.repeat(64),cookie='__Host-walke-session='+adminToken;
 sql.prepare('INSERT INTO admin_sessions VALUES (?,?)').run(hash(adminToken),Date.now()+1e6);
 try{
 const pre=await worker.fetch(request('/api/track','OPTIONS'),env);
 assert.equal(pre.status,204);assert.equal(pre.headers.get('access-control-allow-origin'),pages);
 const res=await worker.fetch(request('/api/inquire','POST',testcase),env);
 assert.equal(res.status,200);const {tracking}=await res.json();
 assert.match(tracking,/^WALKE-(?:[A-F0-9]{8}-){4}[A-F0-9]{8}$/);
 const saved=sql.prepare('SELECT id,tracking_hash FROM inquiries').get();
 assert.equal(saved.tracking_hash,hash(tracking.slice(6).replaceAll('-','').toLowerCase()));
 const lookup=(code,from=pages)=>worker.fetch(request('/api/track','POST',{code},from),env);
 assert.equal((await lookup('a'.repeat(40))).status,404);
 assert.equal((await lookup('invalid')).status,400);
 assert.equal((await lookup(tracking,'https://unrelated.test')).status,404);
 assert.equal((await (await lookup(tracking)).json()).status,'received');
 const upd=(from,auth,status='ready')=>worker.fetch(request('/api/case','PUT',{id:saved.id,status},from,auth),env);
 assert.equal((await upd(origin,'')).status,401);
 assert.equal((await upd(pages,cookie)).status,403);
 assert.equal((await upd(origin,cookie,'invented')).status,400);
 assert.equal((await upd(origin,cookie)).status,200);
 const result=await lookup(tracking),safe=await result.json();
 assert.equal(result.headers.get('cache-control'),'no-store');
 assert.deepEqual(Object.keys(safe).sort(),['status','updated']);assert.equal(safe.status,'ready');
 const [admin]=await (await worker.fetch(request('/api/inquiries','GET',undefined,origin,cookie),env)).json();
 assert.equal(admin.case_status,'ready');assert.equal(admin.tracked,1);assert.equal('tracking_hash' in admin,false);
 }finally{sql.close()}
});
test('WhatsApp checks authenticity, responds to requested service, and ignores duplicates and media',async()=>{
 const {DB,sql}=openDb(true);const env={DB,WHATSAPP_ENABLED:'1',WA_VERIFY_TOKEN:'example-verify-token',WA_APP_SECRET:'example-signature-test-secret',WA_ACCESS_TOKEN:'example-send-token',WA_PHONE_NUMBER_ID:'1234',WA_GRAPH_VERSION:'v27.0'};
 const originalFetch=globalThis.fetch, sends=[];
 globalThis.fetch=async(url,options)=>{sends.push([url,JSON.parse(options.body)]);return new Response('{}')};
 try{
 assert.equal((await worker.fetch(request('/webhook/whatsapp?hub.mode=subscribe&hub.challenge=33&hub.verify_token=wrong'),env)).status,403);
 assert.equal(await (await worker.fetch(request('/webhook/whatsapp?hub.mode=subscribe&hub.challenge=33&hub.verify_token='+env.WA_VERIFY_TOKEN),env)).text(),'33');
 const event=(phone='1234',msg={})=>JSON.stringify({object:'whatsapp_business_account',entry:[{changes:[{field:'messages',value:{metadata:{phone_number_id:phone},messages:[{id:'test-id',type:'text',from:'910000000000',timestamp:Math.round(Date.now()/1000),text:{body:'1'},...msg}]}}]}]});
 const hook=(body,valid=true)=>worker.fetch(new Request(origin+'/webhook/whatsapp',{method:'POST',headers:{'x-hub-signature-256':'sha256='+createHmac('sha256',valid?env.WA_APP_SECRET:'wrong').update(body).digest('hex')},body}),env);
 assert.equal((await hook(event(),false)).status,403);await hook(event('999'));await hook(event('1234',{type:'image'}));assert.equal(sends.length,0);
 assert.equal((await hook(event())).status,200);await hook(event());assert.equal(sends.length,1);assert.match(sends[0][1].text.body,/पारिवारिक आय/);
 await hook(event('1234',{id:'status-id',text:{body:'status'}}));assert.match(sends[1][1].text.body,/#track-application/);
 await hook(event('1234',{id:'opt-out-id',text:{body:'stop'}}));assert.equal(sends.length,2);
 const receipts=sql.prepare('SELECT * FROM wa_delivery_receipts').all();
 assert.equal(receipts.length,2);assert.equal(receipts.some(row=>row.event_hash===hash('test-id')),true);
 }finally{globalThis.fetch=originalFetch;sql.close()}
});
test('customer and admin page JavaScript compiles',async()=>{
 for(const n of ['index.html','en.html']){
  const s=readFileSync(new URL('../'+n,import.meta.url),'utf8');
  assert.ok(s.includes('id="track-application"'));
  for(const script of s.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(script[1]);
 }
 for(const lang of ['hi','en']){
  const res=await worker.fetch(request('/?lang='+lang),{}),text=await res.text();
  assert.equal(res.status,200);assert.ok(text.includes("api('case','PUT'"));
  for(const script of text.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(script[1]);
 }
});
