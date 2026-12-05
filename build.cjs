'use strict';
const fs=require('fs'); const path=require('path'); const dir=__dirname;
const core=fs.readFileSync(path.join(dir,'core.js'),'utf8').replace(/'use strict';/,'').replace(/if\(typeof module!=='undefined'\).*$/s,'');
const ui=fs.readFileSync(path.join(dir,'ui.js'),'utf8').replace("const C=typeof require==='function'?require('./core.js'):window.TwoColors;",'const C=window.TwoColors;');
const script=`<script>window.TwoColors=(()=>{${core};return {normalizeHex,parseHex,luminance,contrastRatio,evaluate,suggestBlackWhite,validateState,makeExportState};})();${ui}</script>`;
const html=fs.readFileSync(path.join(dir,'template.html'),'utf8').replace('<script src="ui.js"></script>',script); fs.writeFileSync(path.join(dir,'index.html'),html);
