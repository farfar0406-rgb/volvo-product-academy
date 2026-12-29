/* VOLVO PRODUCT ACADEMY — vehicle paint visualizer integrated with Specs. */
(()=>{
'use strict';
const PALETTE=[{"code":"614","name":"極地白","hex":"#F4F5F1","models":["XC40","EX40","EC40","V60","XC60","XC90","EX60"]},{"code":"626","name":"雲朵藍","hex":"#CCDDE8","models":["XC40","EX40","EC40","EX30"]},{"code":"707","name":"珍珠白","hex":"#EBECE7","models":["XC40","EX40","EC40","V60","XC60","XC90","ES90","EX90","EX30","EX60"]},{"code":"717","name":"瑪瑙黑","hex":"#1C252A","models":["XC40","EX40","EC40","V60","XC60","XC90","ES90","EX90","EX30","EX60"]},{"code":"723","name":"丹寧藍","hex":"#536C7B","models":["XC40","EX40","EC40","V60","XC60","XC90","EX90","EX60"]},{"code":"736","name":"薄暮金","hex":"#BCA991","models":["V60","XC60","XC90"]},{"code":"739","name":"野莓紅","hex":"#643C50","models":["XC60","XC90","ES90","EX90"]},{"code":"740","name":"薄霧灰","hex":"#9DA5A6","models":["XC40","EX40","EC40","V60","XC60","XC90","ES90","EX90","EX30","EX60"]},{"code":"743","name":"瀚漠沙","hex":"#CBB99F","models":["XC40","EX40","EC40","ES90","EX90","EX30","EX60"]},{"code":"745","name":"流光銀","hex":"#B7C3C9","models":["XC40","EX40","EC40","V60","XC60","XC90","ES90","EX90","EX60"]},{"code":"746","name":"森湖綠","hex":"#5B756B","models":["XC40","EX40","EC40","V60","XC60","XC90","EX90","EX60"]},{"code":"750","name":"石楠銅 (Heather Bronze)","hex":"#A78982","models":["EX60"],"ukOnly":true}];
const PHOTO_UK={
 'ex60uk':{local:'./assets/ex60-side.jpg',backup:'https://www.volvocars.com/images/cs/v3/assets/blt0feaa88e629251fc/bltc5e6d77893c70fa4/6968fee8e819e5c508baa067/ex60-us-bento1-4-5.jpg?branch=prod_alias&format=auto&iar=0&quality=85&w=1920'},
 'es90uk':{local:'./assets/es90-side.jpg',backup:'https://www.volvocars.com/images/cs/v3/assets/blt0feaa88e629251fc/blt738fbbe0ec443bcc/690dab8e9541a773db5f0919/my26_es90_ext_side_left_16x9.jpg?branch=prod_alias&format=auto&iar=0&quality=85&w=1920'}
};
const MODEL_NAME={ex90:'EX90',xc90:'XC90',xc60:'XC60',v60:'V60',xc40:'XC40',ex40:'EX40',ec40:'EC40',ex30:'EX30',ex60uk:'EX60',es90uk:'ES90'};
const PAINT_CHOICE={};
let drawSequence=0;
const selected=(id, cs)=>PAINT_CHOICE[id] || (cs.find(c=>c.code==='740')?.code || cs[0]?.code);
const modelColors=(id)=>PALETTE.filter(c=>c.models.includes(MODEL_NAME[id]));
const ukNote=id=>id==='ex60uk'||id==='es90uk';
function hexRGB(h){const a=h.slice(1);return [parseInt(a.slice(0,2),16),parseInt(a.slice(2,4),16),parseInt(a.slice(4,6),16)];}
function esc(x){return String(x).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function ui(id){
 const items=modelColors(id);
 if(!items.length)return '';
 const current=selected(id,items);
 return `<section class="vc-widget" data-vc-model="${id}" aria-label="${MODEL_NAME[id]} 車身車色展示">
 <div class="vc-heading"><strong>${MODEL_NAME[id]} 車色預覽</strong><span>${ukNote(id)?'UK 市場示意':'依上傳 MY27 車色表'}</span></div>
 <div class="vc-layout"><div class="vc-swatches" role="group" aria-label="選擇車色">${items.map(c=>`<button type="button" data-vc-code="${esc(c.code)}" class="vc-swatch ${current===c.code?'active':''}" aria-pressed="${current===c.code}" title="${esc(c.name)} ${esc(c.code)}"><span class="vc-dot" style="background:${c.hex}"></span><span class="vc-swatch-caption"><b>${esc(c.code)}</b><small>${esc(c.name)}</small></span></button>`).join('')}</div>
 <div class="vc-stage"><div class="vc-canvas-wrap"><canvas class="vc-canvas" role="img" aria-label="${MODEL_NAME[id]} 以所選車色呈現的車側影像"></canvas><div class="vc-loading">準備車側照片…</div></div>
 <div class="vc-color-current" aria-live="polite"></div>
 <p class="vc-disclaimer">車色為影像模擬示意，非原廠調色標準。僅車身烤漆變色；玻璃、輪圈、輪胎及下方防刮件維持原圖。${ukNote(id)?'英國車色僅供參考，臺灣配色待官方公布。':'實際可選配色仍須以各年式、等級與臺灣原廠公告為準。'}</p>
 </div></div>
 </section>`;
}
function refreshButtons(w,code){w.querySelectorAll('[data-vc-code]').forEach(b=>{const on=b.dataset.vcCode===code;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on?'true':'false')});}
function loadImage(src,cb){const img=new Image();img.onload=()=>cb(null,img);img.onerror=()=>cb(new Error('photo not found'));img.src=src;}
function bodyPixelMask(x,y,w,h,r,g,b,id){
 // The source Volvo profiles have neutral white studio backgrounds.
 const X=x/w,Y=y/h;
 const lum=.2126*r+.7152*g+.0722*b;
 // White studio and almost-black exterior parts are not painted.
 if(lum>246 || (r>232&&g>232&&b>232) || lum<15)return 0;
 const side={ex90:[.18,.83],xc90:[.19,.81],xc60:[.18,.80],v60:[.18,.82],xc40:[.19,.79],ex40:[.20,.81],ec40:[.20,.81],ex30:[.20,.79],ex60uk:[.18,.82],es90uk:[.18,.82]};
 const [front,rear]=side[id]||[.19,.81];
 // Left-to-right side view; exclude glass roof/windows and lower black cladding.
 if(id==='ex60uk'){
  // EX60 side photograph: keep its studio backdrop, glass, wheels and tyres untouched.
  if(X<.105||X>.90||Y<.345||Y>.618)return 0;
  if(Y<.474&&X>.29&&X<.84)return 0;
  if(Y>.485&&(Math.abs(X-.195)<.075||Math.abs(X-.75)<.080))return 0;
  if(Y>.571)return 0;
 }else if(id==='es90uk'){
  // ES90 studio photograph is positioned lower than the Taiwan reference profiles.
  if(X<.065||X>.945||Y<.31||Y>.715)return 0;
  if(Y<.53&&X>.28&&X<.89)return 0;
  if(Y>.585&&(Math.abs(X-.194)<.085||Math.abs(X-.796)<.082))return 0;
  if(Y>.675)return 0;
 }else{
  if(X<.013||X>.985||Y<.13||Y>.79)return 0;
  if(Y<.43&&X>.28&&X<.91)return 0;
 }

 if(Y<.34&&X<.25)return 0;
 if(Y>.67){if(Math.abs(X-front)<.086||Math.abs(X-rear)<.084)return 0;}
 if(Y>.73&&X>.13&&X<.92)return 0;
 if(Y>.58&&Math.abs(X-front)<.095||Y>.58&&Math.abs(X-rear)<.095)return 0;
 // Avoid glass, windows, dark plastic, chrome/sharp highlights.
 if(Y<.50&&lum<72)return 0;
 if(Y>.60&&lum<40)return 0;
 return Math.min(1,Math.max(.22,(lum-22)/65));
}
function repaint(id,img,canvas,hex){
 const W=img.naturalWidth,H=img.naturalHeight;
 const MAX=1050, scale=Math.min(1,MAX/W);canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale);
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(img,0,0,canvas.width,canvas.height);
 let original;
 try{original=ctx.getImageData(0,0,canvas.width,canvas.height);}catch(e){return false;}
 const data=original.data, rgb=hexRGB(hex);
 // Estimate original paint brightness from the centre of the front/rear doors.
 let estimates=[];
 const w=canvas.width,h=canvas.height;
 for(let y=Math.round(.51*h);y<Math.round(.67*h);y+=4){for(let x=Math.round(.36*w);x<Math.round(.58*w);x+=4){const i=(y*w+x)*4,l=.2126*data[i]+.7152*data[i+1]+.0722*data[i+2];if(l>25&&l<230)estimates.push(l)}}
 estimates.sort((a,b)=>a-b);const base=estimates.length?estimates[Math.floor(estimates.length*.52)]:125;
 for(let y=0;y<h;y++){for(let x=0;x<w;x++){
  const i=(y*w+x)*4,r=data[i],g=data[i+1],b=data[i+2];
  const alpha=bodyPixelMask(x,y,w,h,r,g,b,id);if(alpha<=0)continue;
  const l=.2126*r+.7152*g+.0722*b;
  const brightness=Math.max(.42,Math.min(1.37,1+(.72*(l-base))/(base+65)));
  const tint=rgb.map(v=>Math.min(253,v*brightness));
  // Retain slight grey original detail to keep panel creases and studio lighting natural.
  const blend=.90*alpha;
  data[i]=r*(1-blend)+tint[0]*blend;
  data[i+1]=g*(1-blend)+tint[1]*blend;
  data[i+2]=b*(1-blend)+tint[2]*blend;
 }}
 ctx.putImageData(original,0,0);return true;
}
function show(widget){
 const id=widget.dataset.vcModel, items=modelColors(id),code=selected(id,items),item=items.find(c=>c.code===code)||items[0];if(!item)return;
 widget.querySelector('.vc-color-current').textContent=`選定：${item.code}｜${item.name}`;
 refreshButtons(widget,code);
 const canvas=widget.querySelector('canvas'),loading=widget.querySelector('.vc-loading');
 const seq=++drawSequence;
 const renderImage=(img)=>{if(!widget.isConnected||seq!==drawSequence)return;try{const ok=repaint(id,img,canvas,item.hex);loading.style.display=ok?'none':'block';if(!ok){loading.textContent='照片載入成功，但瀏覽器未允許讀取像素；請使用 GitHub Pages 網址。'}}catch(e){loading.textContent='車色預覽暫不可用';}};
 const source=id.endsWith('uk')?PHOTO_UK[id].local:IMG[id];
 loadImage(source,(err,img)=>{if(!err)return renderImage(img);if(id.endsWith('uk'))loadImage(PHOTO_UK[id].backup,(e,im)=>{if(!e)return renderImage(im);loading.textContent='暫時無法載入車側照片'});else loading.textContent='暫時無法載入車側照片'});
}
function attach(w){w.querySelectorAll('[data-vc-code]').forEach(b=>b.addEventListener('click',()=>{const id=w.dataset.vcModel;PAINT_CHOICE[id]=b.dataset.vcCode;show(w)}));show(w);}
function injectTW(){
 const id=M[cur]?.id,hero=document.getElementById('hero');if(!hero||hero.hidden||!id)return;
 const existing=hero.querySelector('.vc-widget');if(existing)existing.remove();
 const oldImage=hero.querySelector('.imgbox');
 if(oldImage)oldImage.style.display='none';
 hero.insertAdjacentHTML('afterbegin',ui(id));const widget=hero.querySelector('.vc-widget');if(widget)attach(widget);
}
function injectUK(){
 const host=document.getElementById('ukSpecsHost');if(!host||host.hidden)return;
 const id=vcActiveUK;
 host.querySelector('.vc-widget')?.remove();
 host.insertAdjacentHTML('afterbegin',ui(id));const w=host.querySelector('.vc-widget');if(w)attach(w);
}
const originalTW=render;render=function(...args){const result=originalTW.apply(this,args);injectTW();return result;};
// The UK renderer is module-private; observe its common host instead.
const ukHost=document.getElementById('ukSpecsHost');
if(ukHost){
 new MutationObserver(()=>{
  if(ukHost.hidden||ukHost.querySelector('.vc-widget'))return;
  const active=document.querySelector('[data-uk-spec].on');
  if(active)vcActiveUK=active.dataset.ukSpec;
  if(ukHost.querySelector('.uk-header'))injectUK();
 }).observe(ukHost,{childList:true});
}
let vcActiveUK='ex60uk';
const style=document.createElement('style');style.textContent=`
.vc-widget{background:#fafcfc;border:1px solid #d8e1e6;border-radius:16px;margin:0 0 16px;padding:14px;box-shadow:0 4px 18px #0a22300a;}
.vc-heading{display:flex;justify-content:space-between;gap:9px;align-items:baseline;margin-bottom:12px;color:#183348;flex-wrap:wrap}.vc-heading strong{font-size:17px}.vc-heading span{font-size:11px;color:#69808a}
.vc-layout{display:grid;grid-template-columns:minmax(132px,180px) minmax(0,1fr);gap:12px;align-items:start}
.vc-swatches{display:grid;grid-template-columns:1fr 1fr;gap:5px;max-height:270px;overflow-y:auto;align-content:start;padding:2px}
.vc-swatch{display:flex;gap:6px;align-items:center;min-width:0;border:1px solid #d2dce2;background:white;border-radius:9px;padding:6px 5px;text-align:left;cursor:pointer;color:#244054}
.vc-swatch.active{border-color:#224a61;outline:2px solid #36647b;outline-offset:0;background:#eff5f7}
.vc-dot{width:25px;height:25px;flex-shrink:0;border:1px solid #a2abb1;border-radius:6px;box-shadow:inset 0 0 3px #0002}
.vc-swatch-caption{min-width:0;display:block}.vc-swatch b{font-size:12px;display:block;line-height:1.1}.vc-swatch small{display:block;font-size:9px;color:#607781;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vc-stage{min-width:0}.vc-canvas-wrap{position:relative;min-height:150px;background:linear-gradient(#fff,#f6f8f9);display:grid;place-items:center;border-radius:12px;overflow:hidden}
.vc-canvas{display:block;width:100%;height:auto;max-height:300px;object-fit:contain}.vc-loading{position:absolute;font-size:12px;color:#768791}
.vc-color-current{font-size:13px;font-weight:750;color:#23465a;margin-top:7px}.vc-disclaimer{font-size:11px;line-height:1.5;color:#6c7e87;margin:7px 0 0}
@media(max-width:640px){.vc-layout{grid-template-columns:1fr}.vc-swatches{grid-template-columns:repeat(3,minmax(0,1fr));max-height:none}.vc-swatch{padding:5px 4px}.vc-dot{width:22px;height:22px}.vc-swatch small{font-size:9px}.vc-canvas-wrap{min-height:100px}}
`;
document.head.appendChild(style);
if(!document.getElementById('hero')?.hidden)injectTW();
})();
