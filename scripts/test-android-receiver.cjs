'use strict';
// Optional local integration check. Supply an already checked-out v89 Android
// source directory. Private app code is never copied into this public project.
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const {webcrypto,createHash}=require('node:crypto');
const {fixtures,dailyCase,coupleCase,encode,plain,loadCodecs}=require('../tests/compat-helpers.cjs');
const androidRoot=process.argv[2];
if(!androidRoot){console.error('Usage: node scripts/test-android-receiver.cjs /path/to/v89-android-repository');process.exit(2);}
const assets=path.join(path.resolve(androidRoot),'android/assets');
const appSource=fs.readFileSync(path.join(assets,'app.js'),'utf8');
const marker='let sharedResultRequest = 0;';
assert.ok(appSource.includes(marker),'The supplied app does not contain the expected shared-result receiver.');
const native=vm.createContext({window:{crypto:webcrypto},TextEncoder,TextDecoder,btoa,atob});
for(const file of ['result-link-v1.js','fortune-card-v1.js'])vm.runInContext(fs.readFileSync(path.join(assets,file),'utf8'),native,{filename:file});
function node(tag,text='',className=''){
  return {tag,textContent:text,className,children:[],attributes:{},append(...children){this.children.push(...children);},
    setAttribute(key,value){this.attributes[key]=value;},remove(){this.removed=true;},focus(){}};
}
const body=node('body');
const document={body,createElement:node,querySelectorAll(){return body.children.filter(item=>!item.removed);}};
const warnings=[];
vm.runInContext(appSource.slice(appSource.indexOf(marker)),Object.assign(native,{document,node,console:{warn:value=>warnings.push(value)}}));
const web=loadCodecs();
async function main(){
  const results=[];
  const annual={kind:'personal',headline:fixtures.annual.titles[0],summary:fixtures.annual.readings[0].summary,score:0,mascot:'1'};
  for(const info of [dailyCase(0,0,false,true),fixtures.longBoundaryCase.info,coupleCase(35),annual]){
    const short=web.DalgeulFortuneCard.webToken(info,web.DalgeulResultLink.pack(info));
    const {token}=await web.DalgeulFortuneCard.read(short);
    assert.ok(token.length<=9000 && /^(?:r1\.)?[A-Za-z0-9_-]+$/.test(token));
    await native.window.dalgeulOpenSharedResult(token);
    const screen=JSON.stringify(body.children.filter(item=>!item.removed));
    for(const key of ['headline','summary','today','todayAdvice','todayCaution','week','weekSummary','weekAdvice','weekCaution']){
      if(info[key])assert.ok(screen.includes(info[key]),'Missing rendered field: '+key);
    }
    assert.equal(body.children.filter(item=>!item.removed).length,1);
    results.push({kind:info.kind,webFormat:short.split('.')[0],webLength:short.length,canonicalLength:token.length,
      sameResult:JSON.stringify(plain((await native.window.DalgeulFortuneCard.read(token)).info))===JSON.stringify(plain((await web.DalgeulFortuneCard.read(token)).info)),rendered:true});
  }
  await native.window.dalgeulOpenSharedResult(encode({...dailyCase(0,0),birth:'1990-01-01'}));
  const screen=JSON.stringify(body.children.filter(item=>!item.removed));
  assert.ok(screen.includes('공유 링크를 확인'));assert.ok(!screen.includes('1990-01-01'));assert.deepEqual(warnings,[]);
  console.log(JSON.stringify({testType:'Modified web codecs -> actual supplied v89 JS receiver (Node VM, no Android OS)',
    appJsSha256:createHash('sha256').update(appSource).digest('hex'),cases:results,privateFieldRejected:true,
    networkRequests:0,externalMessages:0},null,2));
}
main().catch(error=>{console.error(error);process.exitCode=1;});
