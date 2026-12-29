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
 if(lum>246 || (r>232&&g>232&&b>232) || lum<7)return 0;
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
 // Window glazing is excluded geometrically above.
 if(Y>.60&&lum<13)return 0;
 return Math.min(1,Math.max(.85,(lum-6)/30));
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
 host.insertAdjacentHTML('afterbegin',ui(id));const w=host.querySelector('.vc-widget');if(w)attach(w);extraUKSections(host,id);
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
const UK_DEEP={
 ex60uk:{names:['P6 RWD','P10 AWD','P12 AWD'],metrics:[
 ['高壓電氣架構',['800V','800V','800V']],['最大總重',['2,640 kg','2,800 kg','2,860 kg']],
 ['最大拖曳重量',['2,000 kg','2,400 kg','2,400 kg']],['最大車頂載重',['100 kg','100 kg','100 kg']],
 ['WLTP 綜合續航 (UK 原始英里)',['379 mi','410.1 mi','505.2 mi']],['WLTP 市區續航',['482.8 mi','506.4 mi','621.4 mi']],
 ['WLTP 綜合耗電',['24','25.9','25.7'],'kWh／100 miles'],['WLTP 市區耗電',['18.8','20.9','20.9'],'kWh／100 miles'],
 ['AC 0–100% (三相 16A)',['8 小時','9 小時','11 小時']],['DC 10–80%',['16 分','16 分','19 分']],
 ['官方 DC 測試站功率',['350 kW','400 kW','400 kW']],['安全極速',['約 180 km/h','約 180 km/h','約 180 km/h']]
 ],size:[['迴轉直徑','11 m'],['含後視鏡車寬','2,067 mm'],['收摺後視鏡車寬','1,993 mm'],['前／後輪距','1,654／1,639 mm'],['前／後頭部空間','1,041／1,030 mm'],['前／後腿部空間','1,058／951 mm'],['前／後肩部空間','1,437／1,374 mm'],['後座放倒最大容量','1,647 L'],['行李廂地板下儲物','63 L']],
 features:{'充電與高壓系統':['22 kW 車載充電器 (OBC)','400V DC/DC Booster','800V 架構','雙向充電','Breathe Charge 軟體','Plug & Charge','6m 32A 充電線'],
 '空調與舒適':['三區恆溫空調','熱泵系統','車室空氣淨化與遠端預清淨','方向盤加熱','遠端預先空調','駐車舒適模式','加熱雨刷'],
 '駕駛輔助':['11.4 吋數位儀錶','15.04 吋曲面 OLED 中控','360 度 3D 環景','Pilot Assist','BLIS 盲點偵測','Park Pilot Assist','車道維持輔助','路口主動煞車','駕駛狀態偵測','開門警示','主動式底盤／FSD 避震器'],
 '外觀與輪圈':['20／21／22 吋鋁圈選項','明亮／深色外觀套件','矩陣式 LED 頭燈','高解析 Pixel 頭燈','電控調光玻璃車頂','無框車門及齊平玻璃','固定式全景車頂','後窗深色玻璃'],
 '車室與飾板':['Nordico 植然皮','通風型 Nordico 座椅','Weathered Grey Ash 灰梣木飾板','水晶媒體控制旋鈕','高階車室氣氛燈','車室置物空間','可滑動杯架'],
 '載物機能':['電動尾門','感應式尾門','前行李廂','可收捲行李遮簾','行李固定網','車頂架固定點'],
 '安全與保護':['安全氣囊與側撞氣簾','Multi-adaptive 前座安全帶','ISOFIX 固定點','車主數位鑰匙 Plus','NFC 智慧卡片鑰匙','WHIPS 頸椎防護','乘客氣囊關閉開關'],
 '座椅':['五座設計','雙前座電動調整','前／後座加熱','雙前座通風','腰靠調整','後座椅背電動傾斜','後座一鍵收折'],
 '音響與數位科技':['Bose Premium 音響','Bowers & Wilkins 高傳真音響','Google 車載系統','OTA 遠端更新','無線 Apple CarPlay／Android Auto','手機無線充電','Volvo Cars App']}
 },
 es90uk:{names:['Single Motor ER','Twin Motor','Twin Motor Performance'],metrics:[
 ['高壓電氣架構',['800V','800V','800V']],['最大總重',['2,900 kg','3,070 kg','3,070 kg']],
 ['最大拖曳重量',['1,600 kg','2,000 kg','2,000 kg']],['最大車頂載重',['75 kg','75 kg','75 kg']],
 ['WLTP 綜合續航 (UK 原始英里)',['412.6 mi','432.5 mi','432.5 mi']],['WLTP 市區續航',['495.9 mi','509.5 mi','509.5 mi']],
 ['WLTP 綜合耗電',['25.1','27','27'],'kWh／100 miles'],['WLTP 市區耗電',['20.8','23','23'],'kWh／100 miles'],
 ['AC 0–100% (三相 16A)',['9 小時','10 小時','10 小時']],['DC 10–80%',['22 分','22 分','22 分']],
 ['官方 DC 測試站功率',['350 kW','350 kW','350 kW']],['安全極速',['約 180 km/h','約 180 km/h','約 180 km/h']]
 ],size:[['迴轉直徑','12 m'],['含後視鏡車寬','2,120 mm'],['收摺後視鏡車寬','2,054 mm'],['前／後輪距','1,676／1,666 mm'],['前／後頭部空間','1,029／960 mm'],['前／後腿部空間','1,079／899 mm'],['前／後肩部空間','1,449／1,422 mm'],['後座放倒最大容量','1,445 L'],['封閉式置物空間','34 L']],
 features:{'充電與高壓系統':['11 kW 車載充電器 (OBC)','800V 架構','Plug & Charge','6m 32A 充電線'],
 '空調與舒適':['四區恆溫空調','熱泵系統','車室空氣淨化及遠端預清淨','方向盤加熱','濕度感測器','加熱雨刷'],
 '駕駛輔助':['9 吋數位儀錶','14.5 吋中控觸控螢幕','抬頭顯示器','360 度 3D 環景','Pilot Assist','BLIS 盲點偵測','Park Pilot Assist','主動式氣壓懸吊','車道維持輔助','路口主動煞車','駕駛狀態偵測'],
 '外觀與輪圈':['20／21／22 吋鋁圈選項','電控調光全景玻璃車頂','固定式全景玻璃車頂','車身同色封閉式水箱護罩','齊平式門把','後窗深色玻璃','高解析 Pixel 頭燈'],
 '車室與飾板':['Birch 樺木飾板','Nordico 植然皮','通風型 Nordico 座椅','高階車室氣氛照明','珠寶式出風口控制旋鈕','高階儀表板及門飾板'],
 '載物機能':['前行李廂','電動尾門','行李廂遮簾','行李固定網'],
 '安全與保護':['雙階段安全氣囊','駕駛膝部安全氣囊','側撞氣簾','ISOFIX 固定點','數位鑰匙 Plus','NFC 智慧卡片鑰匙','WHIPS 頸椎防護'],
 '座椅':['雙前座按摩','前／後座加熱','雙前座電動調整','前座通風','後座椅背電動傾斜','後座舒適型中央扶手','電動腰靠及側邊支撐'],
 '音響與數位科技':['Bose Premium 音響','Bowers & Wilkins 高傳真音響','5G 連線能力','Google 車載系統','OTA 遠端更新','無線 Apple CarPlay／Android Auto','車內對話輔助','Volvo Cars App']}
 }
};
function extraUKSections(host,id){
 const data=UK_DEEP[id];if(!data||host.querySelector('.vc-uk-details'))return;
 const metricRows=data.metrics.map(([key,values,unit])=>`<tr><th>${esc(key)}${unit?' ('+esc(unit)+')':''}</th>${values.map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`).join('');
 const sizeRows=data.size.map(([k,v])=>`<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('');
 const features=Object.entries(data.features).map(([category,items],i)=>`<details class="vc-uk-group" ${i===0?'open':''}><summary>${esc(category)} <small>${items.length} 項</small></summary><div class="vc-feature-list">${items.map(x=>`<span>${esc(x)}</span>`).join('')}</div></details>`).join('');
 host.insertAdjacentHTML('beforeend',`<section class="vc-uk-details"><h3>UK 官方技術細目｜各動力版本</h3><p class="vc-uk-hint">下表保留英國官網原始 WLTP 英里及耗能單位，DC 充電站功率是測試條件，不等於車輛最大受電功率。</p><div class="vc-uk-scroll"><table class="vc-uk-table"><thead><tr><th>項目</th>${data.names.map(n=>`<th>${esc(n)}</th>`).join('')}</tr></thead><tbody>${metricRows}</tbody></table></div><h3>UK 官方空間細項</h3><div class="vc-uk-scroll"><table class="vc-uk-table"><tbody>${sizeRows}</tbody></table></div><h3>UK 官網列示配備與科技</h3><p class="vc-uk-hint">以下為英國官網 Features 項目整理，可能包含標配、選配或僅特定版本提供的項目，<b>不可將全部視為每款標配</b>。請以官網版本配置器與實車為準。</p>${features}<p class="vc-uk-hint">官方來源：<a href="${id==='ex60uk'?'https://www.volvocars.com/uk/cars/ex60-electric/specifications/':'https://www.volvocars.com/uk/cars/es90-electric/specifications/'}" target="_blank" rel="noopener">Volvo Cars UK 規格與配備</a>。</p></section>`);
}
const extraStyle=document.createElement('style');extraStyle.textContent=`.vc-uk-details{margin-top:20px;color:#1a3445}.vc-uk-details h3{font-size:18px;margin:20px 0 9px}.vc-uk-hint{font-size:12px;color:#647d89;line-height:1.65}.vc-uk-scroll{overflow-x:auto;border:1px solid #d9e2e7;border-radius:10px}.vc-uk-table{border-collapse:collapse;width:100%;font-size:13px}.vc-uk-table th,.vc-uk-table td{padding:10px 12px;border-bottom:1px solid #e2e8ec;text-align:left;white-space:nowrap}.vc-uk-table th{background:#f1f5f7;font-weight:700}.vc-uk-group{border:1px solid #d7e3e8;margin-top:7px;border-radius:10px;background:#fff}.vc-uk-group summary{cursor:pointer;padding:12px;font-weight:700}.vc-uk-group small{font-size:11px;color:#748591}.vc-feature-list{display:flex;gap:7px;flex-wrap:wrap;padding:0 11px 13px}.vc-feature-list span{background:#edf3f5;border-radius:8px;padding:6px 8px;font-size:12px;color:#335366}`;document.head.appendChild(extraStyle);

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
