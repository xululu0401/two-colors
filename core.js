'use strict';
const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
function normalizeHex(value){
  if(typeof value !== 'string' || !HEX.test(value.trim())) throw new Error('颜色必须是 #RGB 或 #RRGGBB');
  let h=value.trim().toUpperCase(); if(h.length===4) h='#'+[...h.slice(1)].map(c=>c+c).join(''); return h;
}
function parseHex(value){const h=normalizeHex(value); return [0,1,2].map(i=>parseInt(h.slice(1+i*2,3+i*2),16));}
function channel(c){const s=c/255; return s<=0.04045?s/12.92:Math.pow((s+0.055)/1.055,2.4);}
function luminance(value){const [r,g,b]=parseHex(value).map(channel); return 0.2126*r+0.7152*g+0.0722*b;}
function contrastRatio(foreground,background){const a=luminance(foreground),b=luminance(background); return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);}
function evaluate(foreground,background){const fg=normalizeHex(foreground),bg=normalizeHex(background),ratio=contrastRatio(fg,bg); return {foreground:fg,background:bg,ratio,displayRatio:ratio.toFixed(2),aaNormal:ratio>=4.5,aaaNormal:ratio>=7,aaLarge:ratio>=3,aaaLarge:ratio>=4.5,pass:ratio>=4.5};}
function suggestBlackWhite(foreground,background){const bg=normalizeHex(background); const candidates=['#000000','#FFFFFF']; return candidates.sort((a,b)=>contrastRatio(b,bg)-contrastRatio(a,bg))[0];}
function validateState(input){if(!input||typeof input!=='object'||input.version!==1) throw new Error('JSON 版本无效'); const result=evaluate(input.foreground,input.background); if(typeof input.previewText!=='string'||input.previewText.length>10000) throw new Error('预览文本无效'); return {...result,previewText:input.previewText};}
function makeExportState(foreground,background,previewText){if(typeof previewText!=='string'||previewText.length>10000)throw new Error('预览文本须为字符串且不超过10000字符');return {version:1,foreground:normalizeHex(foreground),background:normalizeHex(background),previewText};}
if(typeof module!=='undefined') module.exports={normalizeHex,parseHex,luminance,contrastRatio,evaluate,suggestBlackWhite,validateState,makeExportState};
