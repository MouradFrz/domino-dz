const {chromium}=require('playwright'),{WebSocketServer,createWebSocketStream}=require('ws'),A=require('aedes'),http=require('http'),fs=require('fs');
const N=+process.argv[2],P=9800+N*10,desk=N===3;
(async()=>{const a=new A(),h=http.createServer();new WebSocketServer({server:h}).on('connection',w=>a.handle(createWebSocketStream(w)));h.listen(P+1);
http.createServer((q,r)=>{const f=q.url.startsWith('/mqtt')?'mqtt.min.js':'index.html';r.setHeader('content-type',f.endsWith('js')?'text/javascript':'text/html');r.end(fs.readFileSync(require('path').join(__dirname,'../public',f)))}).listen(P);
const b=await chromium.launch(),er=[];const pg=async(n,u)=>{const c=await b.newContext({viewport:desk?{width:1200,height:760}:{width:390,height:760}});await c.route(/googleapis/,r=>r.abort());await c.addInitScript(p=>{window.DZ_BROKERS=['ws://localhost:'+p];window.fl=[];const o=Element.prototype.animate;Element.prototype.animate=function(k,t){fl.push(k[0].transform);return o.call(this,k,t)}},P+1);const p=await c.newPage();p.on('pageerror',e=>er.push(e.message));await p.goto(u);await p.fill('#nm',n);return p};
const X=await pg('Ali',`http://localhost:${P}/`);await X.click('#mk');const u=await X.inputValue('#il');const ps=[X,await pg('Sara',u)];if(N>2)ps.push(await pg('Omar',u));
for(const p of ps.slice(1))await p.click('#jn');await X.waitForFunction(k=>ls.textContent.includes('Sara')&&(k<3||ls.textContent.includes('Omar')),N,{timeout:15000});await X.selectOption('#sn',''+N);await X.click('#go');

const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)process.exitCode=1},S=p=>p.evaluate(()=>JSON.parse(sessionStorage.tbl).st);
await X.waitForTimeout(500);
const force=async(sc,w)=>{await X.evaluate(([sc,w])=>{const o=JSON.parse(sessionStorage.tbl);Object.assign(o.st,{v:o.st.v+50,ph:'end',scores:sc,res:{w,g:5,b:0},turn:w,lw:w});sessionStorage.tbl=JSON.stringify(o)},[sc,w]);await X.reload();await X.waitForFunction(()=>!over.hidden&&!nx.disabled,null,{timeout:15000});await X.waitForTimeout(600);await X.click('#nx');await X.waitForTimeout(700)};
const [,Sa,Om]=ps;
await force([50,10],2);ok('exactly half: no choice, winner opens',(await S(X)).pick===-1&&(await S(X)).turn===2);
await force([60,10],0);ok('past half: choosing',(await S(X)).pick===0);
ok('both see 7 tiles',await X.locator('#hand button').count()===7&&await Om.locator('#hand button').count()===7);
ok('opponent has no buttons',await Sa.locator('#acts button').count()===0);
await X.locator('#hand button').first().click();ok('cannot play yet',(await S(X)).board.length===0);
await X.screenshot({path:require('os').tmpdir()+'/domino-pk.png'});
await Promise.all([X.click('[data-w="0"]'),Om.click('[data-w="2"]')]);await X.waitForTimeout(1200);
let s=await S(X);ok('simultaneous disagreement: both votes kept, still waiting '+s.votes,s.pick===0&&s.votes[0]===0&&s.votes[2]===2);await X.screenshot({path:require('os').tmpdir()+'/domino-pk2.png'});
await X.click('[data-w="2"]');await X.waitForTimeout(900);s=await S(Om);ok('agreed: Omar opens',s.pick===-1&&s.turn===2&&/Your turn/.test(await Om.textContent('#acts')));
await Om.locator('#hand button').first().click();await X.waitForTimeout(600);ok('Omar plays',(await S(X)).board.length>=1);
await force([10,60],1);ok('Sara with bot partner',(await S(Sa)).pick===1);await Sa.click('[data-w="3"]');await Sa.waitForTimeout(700);s=await S(Sa);ok('Sara alone picks the bot',s.pick===-1&&(s.turn===3||s.last?.i===3));
await Om.close();await X.waitForTimeout(500);await force([60,10],2);await X.waitForTimeout(7500);await X.click('[data-w="0"]');await X.waitForTimeout(900);s=await S(X);ok('partner gone: Ali decides alone',s.pick===-1&&s.turn===0);
ok('no page errors '+er,!er.length);process.exit()})().catch(e=>{console.error(e);process.exit(1)})
