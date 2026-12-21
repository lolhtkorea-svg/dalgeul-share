'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {repoRoot} = require('./compat-helpers.cjs');

test('Pages staging contains only public assets and cannot overwrite an existing output',()=>{
  const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'dalgeul-pages-test-'));
  const output=path.join(temporary,'site');
  try {
    const python=process.env.PYTHON || 'python3';
    const script=path.join(repoRoot,'scripts/stage-pages.py');
    execFileSync(python,[script,'--output',output]);
    const files=fs.readdirSync(output,{recursive:true}).filter(file=>fs.statSync(path.join(output,file)).isFile())
      .map(file=>file.split(path.sep).join('/')).sort();
    assert.deepEqual(files,[
      '.nojekyll','compose.html','config.js','fortune-card-v1.js','index.html','mission.html','preview.png','privacy.html',
      'result-link-v1.js','share.js','testers/card.jpg','testers/guide.png','testers/icon.png','testers/index.html',
      'weekend.html',
    ]);
    for(const name of files.filter(name=>name!=='.nojekyll'))assert.deepEqual(fs.readFileSync(path.join(output,name)),fs.readFileSync(path.join(repoRoot,name)));
    assert.throws(()=>execFileSync(python,[script,'--output',output],{stdio:'pipe'}),/Destination already exists/);
  } finally {fs.rmSync(temporary,{recursive:true,force:true});}
});
