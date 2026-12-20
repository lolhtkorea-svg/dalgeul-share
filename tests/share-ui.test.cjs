'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {webcrypto, createHash} = require('node:crypto');
const {repoRoot, fixtures, encode, decode, plain, dailyCase, coupleCase} = require('./compat-helpers.cjs');

const playHref = 'https://play.google.com/store/apps/details?id=kr.dalgeul.saju.next&utm_source=result_share&utm_campaign=dalgeul_share';
const resultHtml = fs.readFileSync(path.join(repoRoot,'index.html'),'utf8');
const installTag = resultHtml.match(/<a\b[^>]*\sid\s*=\s*["']install["'][^>]*>/i)?.[0] || '';
const installHref = installTag.match(/\shref\s*=\s*["']([^"']*)["']/i)?.[1];
const openTag = resultHtml.match(/<button\b[^>]*\sid\s*=\s*["']open["'][^>]*>/i)?.[0] || '';

// No browser, network or Kakao SDK is used here. Only callbacks supplied by the
// production scripts are executed; every outgoing operation is a recording stub.
function harness(info = dailyCase(0,0,false,true), options = {}) {
  const nodes = new Map();
  const events = {};
  const calls = {init:0, scrap:[], send:[], copy:[], scripts:[], navigation:[], reload:0};
  const timers = new Map();
  let timerId = 0;
  function node(id) {
    if (nodes.has(id)) return nodes.get(id);
    const result = {id,hidden:['copy-result','view-result','error','after-reading'].includes(id),disabled:false,
      textContent:'',href:'',children:[],listeners:{},
      append(...items) { this.children.push(...items); },
      addEventListener(name,fn) { this.listeners[name] = fn; },
      removeAttribute(name) { delete this[name]; }, remove() { this.removed = true; }};
    nodes.set(id,result);
    return result;
  }
  const location = {hash:'#'+(options.token ?? encode(info)),search:options.search || '',reload(){calls.reload++;}};
  Object.defineProperty(location,'href',{set(value){calls.navigation.push(value);}});
  const document = {hidden:false,getElementById:node,querySelector:node,
    addEventListener(name,fn){events['document:'+name] = fn;},createElement:tag=>node(tag+'-'+nodes.size),
    head:{append(script){calls.scripts.push(script); if(options.scriptFailure) queueMicrotask(()=>script.onerror?.());}}};
  let initialized = false;
  const Kakao = {isInitialized:()=>initialized,init(){initialized=true;calls.init++;},Share:{
    scrapImage(args){calls.scrap.push(args);return options.scrap ? options.scrap() : Promise.resolve({infos:{original:{url:'https://k.kakaocdn.net/dn/test/logo.png'}}});},
    sendDefault(args){calls.send.push(plain(args));if(options.sendError)throw Error('mock send error');return options.sendPromise;},
  }};
  const window = {crypto:webcrypto,addEventListener(name,fn){events[name] = fn;}};
  if(!options.noSdk)window.Kakao = Kakao;
  const navigator = {userAgent:options.userAgent || 'Android test',clipboard:{writeText(text){
    if(options.clipboardError)return Promise.reject(Error('mock clipboard error'));
    calls.copy.push(text);return Promise.resolve();
  }}};
  const context = vm.createContext({window,document,location,navigator,TextEncoder,TextDecoder,Uint8Array,
    btoa,atob,URL,Promise,queueMicrotask,
    setTimeout(fn,delay){timers.set(++timerId,{fn,delay});return timerId;},clearTimeout(id){timers.delete(id);}});
  const read = file=>fs.readFileSync(path.join(repoRoot,file),'utf8');
  vm.runInContext(read('result-link-v1.js'),context);
  vm.runInContext(read(options.baseline ? 'tests/fixtures/v89/fortune-card-v1.js' : 'fortune-card-v1.js'),context);
  vm.runInContext(read('config.js'),context);
  if(options.noHasOwn)vm.runInContext('Object.hasOwn = undefined;',context);
  if(options.boundaryLength) {
    // Isolated boundary control-flow test, deliberately not a valid card fixture.
    window.DalgeulFortuneCard = {read:async()=>({info,token:encode(info)}),webToken:()=> 'a'.repeat(options.boundaryLength)};
  }
  return {node,nodes,window,context,events,calls,location,document,timers,read,
    async compose(){await vm.runInContext(read(options.baseline ? 'tests/fixtures/v89/share.js':'share.js'),context);await tick();},
    async result(){
      node('install').href = installHref?.replaceAll('&amp;', '&');
      node('open').disabled = /\sdisabled\b/i.test(openTag);
      node('open').hidden = /\shidden\b/i.test(openTag);
      const source=[...resultHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n');
      await vm.runInContext(source,context);await tick();
    },
    async click(id){const item=node(id);if(!item.disabled)await (item.onclick || item.listeners.click)?.();await tick();}};
}
async function tick(){for(let i=0;i<3;i++)await new Promise(resolve=>setImmediate(resolve));}

test('optional links are below app controls and only shown on valid readings',async()=>{
  const section=resultHtml.match(/<section id="after-reading" hidden[^>]*>([\s\S]*?)<\/section>/);
  assert.ok(section && section.index>resultHtml.indexOf(openTag));
  const links=['weekend.html','https://www.instagram.com/dalgeul_official/',
    'https://www.youtube.com/@dalgeul_official','https://www.tiktok.com/@dalgeul_official'];
  assert.deepEqual([...section[1].matchAll(/<a [^>]*href="([^"]+)"[^>]*rel="[^"]*noreferrer[^"]*"/g)].map(m=>m[1]),links);
  for(const h of [harness(),harness(coupleCase(35),{userAgent:'iPhone'})]){
    await h.result();
    assert.equal(h.node('after-reading').hidden,false);
    assert.equal(h.node('install').href,playHref);
    assert.equal(h.calls.navigation.length,0);
  }
  const bad=harness(undefined,{token:'f1.invalid!'});
  await bad.result();
  assert.equal(bad.node('after-reading').hidden,true);
});

test('weekend suggestions work offline, only the fixed question URL can be copied',async()=>{
  const html=fs.readFileSync(path.join(repoRoot,'weekend.html'),'utf8');
  const url='https://lolhtkorea-svg.github.io/dalgeul-share/weekend.html';
  const elements={place:{value:''},pace:{value:''}};
  const nodes={},copies=[];
  const document={getElementById(id){return nodes[id]??={elements,addEventListener(name,cb){this[name]=cb;}};}};
  const navigator={clipboard:{writeText:v=>copies.push(v)}};
  vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],{document,navigator,location:{hash:'#private',search:'?private'}});
  assert.equal(nodes.plan.hidden,true);
  elements.place.value='B'; nodes.choices.change();
  assert.equal(nodes.plan.hidden,true);
  for(const [key,title] of Object.entries({AA:'영화',AB:'볼링',BA:'산책',BB:'자전거'})){
    [elements.place.value,elements.pace.value]=key;
    nodes.choices.change();
    assert.equal(nodes.plan.hidden,false);
    assert.ok(nodes.pick.textContent.includes(title));
    await nodes.copy.click();
    assert.equal(copies.at(-1),url);
  }
  delete navigator.clipboard;
  await nodes.copy.click();
  assert.ok(nodes.status.textContent.endsWith(url));
  assert.ok(!nodes.status.textContent.includes('private'));
});

test('frozen reproduction source is exactly the deployed v89 snapshot',()=>{
  const metadata=JSON.parse(fs.readFileSync(path.join(repoRoot,'tests/fixtures/v89/source.json'),'utf8'));
  for(const [name,expected] of Object.entries(metadata.sha256)) {
    const bytes=fs.readFileSync(path.join(repoRoot,'tests/fixtures/v89',name));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),expected);
  }
});

test('original share.js boundary: 1099/1100 ready; 1101 hidden (isolated control flow)',async()=>{
  for(const length of [1099,1100,1101]) {
    const h=harness(undefined,{baseline:true,boundaryLength:length});await h.compose();
    assert.equal(h.node('prepare-share').hidden,length>1100);
    assert.equal(h.calls.scrap.length,length>1100?0:1);
    assert.equal(h.calls.send.length,0);
  }
});

test('real allowlisted 1125-char link reproduces old hidden button and new compact, visible flow',async()=>{
  const original=harness(fixtures.longBoundaryCase.info,{baseline:true,token:fixtures.longBoundaryCase.r1});
  await original.compose();
  assert.equal(original.node('prepare-share').hidden,true);
  const fixed=harness(fixtures.longBoundaryCase.info,{token:fixtures.longBoundaryCase.r1});await fixed.compose();
  assert.equal(fixed.node('prepare-share').hidden,false);
  assert.equal(fixed.calls.init,0);assert.equal(fixed.calls.scrap.length,0);assert.equal(fixed.calls.send.length,0);
  await fixed.click('prepare-share');assert.equal(fixed.calls.send.length,0);
  await fixed.click('prepare-share');assert.equal(fixed.calls.send.length,1);
  const template=fixed.calls.send[0];
  const web=template.content.link.webUrl.split('#')[1];
  assert.equal(web.length,134);assert.match(web,/^f2\./);
  assert.deepEqual(plain((await fixed.window.DalgeulFortuneCard.read(web)).info),fixtures.longBoundaryCase.info);
  assert.deepEqual(decode(fixed.node('view-result').href.split('#')[1]),fixtures.longBoundaryCase.info);
  assert.ok(Buffer.byteLength(JSON.stringify(template),'utf8')<=2048);
});

test('page entry and copying make no Kakao calls; explicit second click supplies only result template',async()=>{
  const h=harness();await h.compose();await h.click('copy-result');
  assert.equal(h.calls.copy.length,1);assert.equal(h.calls.init,0);assert.equal(h.calls.scrap.length,0);assert.equal(h.calls.send.length,0);
  await h.click('prepare-share');assert.equal(h.calls.init,1);assert.equal(h.calls.scrap.length,1);assert.equal(h.calls.send.length,0);
  await h.click('prepare-share');assert.equal(h.calls.send.length,1);
  assert.equal(h.calls.scrap[0].imageUrl,'https://lolhtkorea-svg.github.io/dalgeul-share/preview.png');
  const links=h.calls.send[0].content.link;assert.equal(links.webUrl,links.mobileWebUrl);
  assert.deepEqual(Object.keys(links).sort(),['mobileWebUrl','webUrl']);
  assert.equal(h.calls.navigation.length,0);
});

test('older engines without Object.hasOwn still compact a valid daily card',async()=>{
  const h=harness(undefined,{noHasOwn:true});await h.compose();
  assert.equal(h.node('error').hidden,true);assert.equal(h.node('copy-result').hidden,false);
  await h.click('prepare-share');await h.click('prepare-share');assert.equal(h.calls.send.length,1);
});

test('SDK/SRI load failure, image failure, send failure and clipboard failure preserve usable fallback',async()=>{
  for(const options of [{noSdk:true,scriptFailure:true},{scrap:()=>Promise.reject(Error('offline'))},{sendError:true},{clipboardError:true}]) {
    const h=harness(undefined,options);await h.compose();await h.click('prepare-share');
    assert.equal(h.node('view-result').hidden,false);assert.equal(h.node('copy-result').hidden,false);
    if(options.sendError)await h.click('prepare-share');
    await h.click('copy-result');
    assert.equal(h.node('error').hidden,true);
    if(options.noSdk) {
      assert.equal(h.calls.scripts.length,1);assert.equal(h.calls.scripts[0].referrerPolicy,'no-referrer');
      assert.equal(h.calls.scripts[0].crossOrigin,'anonymous');assert.match(h.calls.scripts[0].integrity,/^sha384-/);
      assert.equal(h.calls.scripts[0].removed,true);
    }
  }
});

test('final template budget counts the returned image URL; excessive cards remain visible with copy fallback',async()=>{
  const h=harness(undefined,{scrap:()=>Promise.resolve({original:{url:'https://k.kakaocdn.net/'+ 'x'.repeat(2200)}})});
  await h.compose();await h.click('prepare-share');
  assert.equal(h.node('prepare-share').hidden,false);assert.equal(h.node('prepare-share').disabled,true);
  assert.equal(h.node('copy-result').hidden,false);assert.equal(h.node('view-result').hidden,false);
  assert.equal(h.calls.send.length,0);
});

test('untrusted logo schemes and hosts are rejected without sending the result',async()=>{
  for(const url of ['javascript:alert(1)','https://kakaocdn.net.evil.invalid/logo.png','https://user:pass@k.kakaocdn.net/logo']) {
    const h=harness(undefined,{scrap:()=>Promise.resolve({original:{url}})});await h.compose();await h.click('prepare-share');
    assert.equal(h.calls.send.length,0);assert.equal(h.node('prepare-share').textContent,'카카오톡 연결 다시 시도');
  }
});

test('SDK and image timeouts release the button and keep canonical links',async()=>{
  for(const options of [{noSdk:true},{scrap:()=>new Promise(()=>{})}]) {
    const h=harness(undefined,options);await h.compose();const pending=h.click('prepare-share');await tick();
    for(const {fn,delay} of [...h.timers.values()])if(delay===10000)fn();
    await pending;assert.equal(h.node('prepare-share').disabled,false);
    assert.equal(h.node('copy-result').hidden,false);assert.equal(h.calls.send.length,0);
  }
});

test('invalid/private data never enables copying, SDK preparation or app navigation',async()=>{
  for(const token of ['broken!',encode({...dailyCase(0,0),birth:'1990-01-01'}),encode({...coupleCase(0),summary:'<img onerror=alert(1)>'})]) {
    const h=harness(undefined,{token});await h.compose();
    assert.equal(h.node('error').hidden,false);assert.equal(h.node('prepare-share').hidden,true);
    assert.equal(h.node('copy-result').hidden,true);assert.equal(h.calls.scrap.length,0);assert.equal(h.calls.send.length,0);
    assert.ok(!h.node('error').textContent.includes('1990-01-01'));
  }
});

test('hash change invalidates captured send/copy handlers and pending image responses',async()=>{
  const h=harness();await h.compose();await h.click('prepare-share');
  const oldSend=h.node('prepare-share').onclick;const oldCopy=h.node('copy-result').onclick;
  h.location.hash='#broken';h.events.hashchange();oldSend();await oldCopy();
  assert.equal(h.calls.send.length,0);assert.equal(h.calls.copy.length,0);assert.equal(h.calls.reload,1);
  assert.equal(h.node('view-result').href,undefined);
  let resolveImage;
  const pending=harness(undefined,{scrap:()=>new Promise(resolve=>{resolveImage=resolve;})});await pending.compose();
  const click=pending.click('prepare-share');await tick();pending.location.hash='#broken';pending.events.hashchange();
  resolveImage({original:{url:'https://k.kakaocdn.net/logo.png'}});await click;
  assert.equal(pending.node('prepare-share').disabled,true);assert.equal(pending.node('prepare-share').onclick,null);
});

test('result markup offers a static Play link before decoding, with no tester detour',()=>{
  assert.equal(installHref,playHref.replaceAll('&','&amp;'));
  assert.match(openTag,/\sdisabled\b/i);
  assert.doesNotMatch(resultHtml,/\shref\s*=\s*["'](?:[^"']*\/)?testers(?:[/?#]|["'])/i);
});

test('missing, malformed and private cards keep Play available without enabling result navigation',async()=>{
  for(const token of ['', 'f1.invalid!', encode({...dailyCase(0,0),birthDate:'1985-01-01'})]) {
    const h=harness(undefined,{token});await h.result();
    assert.equal(h.node('open').disabled,true);
    assert.equal(h.node('install').href,playHref);
    await h.click('open');
    assert.deepEqual(h.calls.navigation,[]);
  }
});

function assertPlayLink(h,info) {
  assert.equal(h.node('install').href,playHref);
  const title=h.node('install-title').textContent;
  assert.match(title,info.kind==='couple'?/궁합/:/운세/);
  assert.doesNotMatch(title,info.kind==='couple'?/운세/:/궁합/);
}

test('new cards select the versioned receiver, old cards keep their original receiver, and missing apps return to the same full web result',async()=>{
  const cases = [[dailyCase(0,0,false,true),'result-v2'],[fixtures.longBoundaryCase.info,'result-v2'],
    [coupleCase(35),'result-v2'],...[...fixtures.legacy].map(item=>[item.info,'result'])];
  for(const [info,host] of cases) {
    const initial=harness(info);const token=initial.window.DalgeulFortuneCard.webToken(info,initial.window.DalgeulResultLink.pack(info));
    for(const userAgent of ['Android test','Desktop test']) {
      const h=harness(info,{token,userAgent});await h.result();assert.equal(h.calls.navigation.length,0);
      assert.equal(h.node('open').disabled,false);
      assert.equal(h.node('open').hidden,false);
      assertPlayLink(h,info);
      await h.click('open');assert.equal(h.calls.navigation.length,1);
      assert.equal(h.node('install').href,playHref);
      const uri=h.calls.navigation[0];const data=uri.match(/[?&]data=([^#&]+)/)[1];
      assert.match(data,/^[A-Za-z0-9_-]{10,9000}$/);assert.deepEqual(decode(data),info);
      if(userAgent.startsWith('Android')) {
        assert.ok(uri.startsWith('intent://'+host+'?'));assert.match(uri,/;scheme=dalgeul;package=kr\.dalgeul\.saju\.next;/);
        const fallback=decodeURIComponent(uri.match(/S\.browser_fallback_url=([^;]+)/)[1]);
        assert.equal(fallback,'https://lolhtkorea-svg.github.io/dalgeul-share/?view=web#'+token);
        const browser=harness(info,{token,search:'?view=web',userAgent});
        await browser.result();
        assert.equal(browser.node('open').hidden,true);
        assertPlayLink(browser,info);
        assert.equal(browser.node('lead').textContent,info.kind==='couple'?info.summary:info.headline);
        assert.equal(browser.calls.navigation.length,0);
      } else assert.ok(uri.startsWith('dalgeul://'+host+'?'));
    }
  }
});

test('result page rejects stale click handlers after a hash change',async()=>{
  const h=harness();await h.result();const click=h.node('open').listeners.click;
  h.location.hash='#broken';h.events.hashchange();click();
  h.document.hidden=true;h.events['document:visibilitychange']();
  assert.equal(h.calls.navigation.length,0);assert.equal(h.node('open').disabled,true);
});
