const {chromium}=require('playwright'),{WebSocketServer,createWebSocketStream}=require('ws'),A=require('aedes'),http=require('http'),fs=require('fs');
const N=4,P=9900+N*10,desk=N===3;
(async()=>{const a=new A(),h=http.createServer();new WebSocketServer({server:h}).on('connection',w=>a.handle(createWebSocketStream(w)));h.listen(P+1);
http.createServer((q,r)=>{const f=q.url.startsWith('/mqtt')?'mqtt.min.js':'index.html';r.setHeader('content-type',f.endsWith('js')?'text/javascript':'text/html');r.end(fs.readFileSync(require('path').join(__dirname,'../public',f)))}).listen(P);
const b=await chromium.launch(),er=[];const pg=async(n,u)=>{const c=await b.newContext({viewport:desk?{width:1200,height:760}:{width:390,height:760}});await c.route(/googleapis/,r=>r.abort());await c.addInitScript(p=>{window.DZ_BROKERS=['ws://localhost:'+p];window.fl=[];const o=Element.prototype.animate;Element.prototype.animate=function(k,t){fl.push(k[0].transform);return o.call(this,k,t)}},P+1);const p=await c.newPage();p.on('pageerror',e=>er.push(e.message));await p.goto(u);await p.fill('#nm',n);return p};
const X=await pg('Ali',`http://localhost:${P}/`);await X.click('#mk');const u=await X.inputValue('#il');const ps=[X,await pg('Sara',u)];if(N>2)ps.push(await pg('Omar',u));

const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)process.exitCode=1},S=p=>p.evaluate(()=>JSON.parse(sessionStorage.tbl).st),[,Sa,Om]=ps,seat=(p,n)=>p.locator(`#ls [data-p="${n}"]`);
await Sa.click('#jn');await X.waitForFunction(()=>ls.textContent.includes('Sara'));await Om.click('#jn');await X.waitForFunction(()=>ls.textContent.includes('Omar'));
ok('only the creator can change teams',await seat(Sa,0).isDisabled()&&await seat(X,0).isEnabled());
await seat(X,1).click();await seat(X,2).click();await X.waitForTimeout(500);
ok('swap people: Ali with Sara, seen by all',/Sara/.test(await seat(Om,2).textContent())&&/Omar/.test(await seat(Sa,1).textContent()));
await seat(X,0).click();await seat(X,3).click();await X.waitForTimeout(500);ok('swap with an empty seat',/Bot/.test(await seat(Om,0).textContent())&&/Ali/.test(await seat(Om,3).textContent()));
await X.screenshot({path:require('os').tmpdir()+'/domino-teams.png'});
await X.click('#go');await X.waitForTimeout(600);let s=await S(Om);ok('teams kept in the game: '+s.seats.map(x=>x.nm),s.seats.map(x=>x.nm).join()==='Bot Amine,Omar,Sara,Ali');
await X.evaluate(()=>{const o=JSON.parse(sessionStorage.tbl);Object.assign(o.st,{v:o.st.v+50,ph:'over',scores:[10,100],res:{w:3,g:9,b:0},turn:3,lw:3});sessionStorage.tbl=JSON.stringify(o)});await X.reload();await X.waitForFunction(()=>!over.hidden&&!nx.disabled,null,{timeout:15000});await Sa.waitForTimeout(2200);
ok('creator still runs the table from another seat',await Sa.locator('#nx').isDisabled()&&await Sa.locator('#ct').isHidden());
await X.click('#ct');await Sa.waitForTimeout(700);ok('change teams returns everyone to the table',await Sa.isVisible('#lobby')&&/Ali/.test(await seat(Sa,3).textContent()));
await seat(X,2).click();await seat(X,1).click();await X.waitForTimeout(300);await X.click('#go');await X.waitForTimeout(600);s=await S(Sa);ok('new game: '+s.seats.map(x=>x.nm)+' '+s.scores,s.seats.map(x=>x.nm).join()==='Bot Amine,Sara,Omar,Ali'&&s.scores.join()==='0,0'&&s.ph==='play');
ok('no page errors '+er,!er.length);process.exit()})().catch(e=>{console.error(e);process.exit(1)})
