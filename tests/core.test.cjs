const test=require('node:test');const assert=require('node:assert/strict');const C=require('../core.js');
test('黑白对比度为21',()=>assert.equal(C.contrastRatio('#000','#fff'),21));
test('同色对比度为1',()=>assert.equal(C.contrastRatio('#abc','#abc'),1));
test('#777失败且#767676通过普通AA',()=>{assert.equal(C.evaluate('#777','#fff').aaNormal,false);assert.equal(C.evaluate('#767676','#fff').aaNormal,true)});
test('对称性',()=>assert.equal(C.contrastRatio('#123456','#fedcba'),C.contrastRatio('#fedcba','#123456')));
test('固定序列RGB独立亮度对照与黑白建议回代',()=>{let seed=205;const next=()=>{seed=(1664525*seed+1013904223)>>>0;return seed%256};const hex=v=>'#'+v.map(x=>x.toString(16).padStart(2,'0')).join('');const lum=v=>v.reduce((s,n,i)=>s+[.2126,.7152,.0722][i]*(n<=10?n/(255*12.92):((n/255+.055)/1.055)**2.4),0);for(let i=0;i<300;i++){const a=[next(),next(),next()],b=[next(),next(),next()],la=lum(a),lb=lum(b),expected=la>lb?(la+.05)/(lb+.05):(lb+.05)/(la+.05);assert.ok(Math.abs(C.contrastRatio(hex(a),hex(b))-expected)<1e-12);assert.ok(C.contrastRatio(C.suggestBlackWhite(hex(a),hex(b)),hex(b))>=4.5)}});
test('非法颜色拒绝',()=>assert.throws(()=>C.normalizeHex('red')));
test('建议黑白保持背景并选择更高对比',()=>{const fg=C.suggestBlackWhite('#777','#777');assert.equal(fg,'#000000');assert.equal(C.evaluate(fg,'#777').background,'#777777')});
test('备份校验严格',()=>{const s=C.makeExportState('#777','#fff','hello');assert.equal(C.validateState(s).foreground,'#777777');assert.throws(()=>C.validateState({...s,version:2}));assert.throws(()=>C.validateState({...s,previewText:4}))});
