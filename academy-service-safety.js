/* Volvo Academy — warranty, maintenance, safety reference 2026-12-29 */
(()=>{
'use strict';
function setup(){
 const tabs=document.querySelector('.tabs'),main=document.querySelector('main');
 if(!tabs||!main||document.querySelector('.tab[data-tab="6"]'))return;
 const btn=document.createElement('button');btn.type='button';btn.className='tab';btn.dataset.tab='6';btn.textContent='售後與安全';tabs.appendChild(btn);
 const page=document.createElement('div');page.id='p6';page.className='ac-panel';page.hidden=true;main.appendChild(page);
 tabs.addEventListener('click',event=>{
  const target=event.target.closest('[data-tab]');if(!target)return;
  if(target.dataset.tab==='6'){
   event.stopImmediatePropagation();
   for(let i=1;i<=6;i++){const el=document.getElementById('p'+i);if(el)el.hidden=i!==6;}
   tabs.querySelectorAll('.tab').forEach(el=>el.classList.toggle('on',el===target));
   drawServiceSafety();
  }else page.hidden=true;
 },true);
}
function drawServiceSafety(){
 const host=document.getElementById('p6');if(!host||host.dataset.ready)return;host.dataset.ready='1';
 host.innerHTML=`<div class="sv-wrap">
   <section class="sv-card sv-hero">
     <h2>售後保固與安全資料整合</h2>
     <p>本頁整理你提供的三份內容：<b>VOLVO 延長保固方案</b>、<b>純電動車 4 年 8 萬免費定期保養項目</b>，以及重新平坦化整理的<b>VOLVO 全方位安全科技</b>說明圖。適合作為展間快速查詢與複習使用。</p>
     <div class="sv-tags"><span class="sv-tag">延長保固</span><span class="sv-tag">VOLVO SELEKT</span><span class="sv-tag">純電車保養</span><span class="sv-tag">安全科技說明圖</span></div>
     <div class="sv-note">資料整理依你提供的宣傳單頁內容。售價、適用條件與保養專案仍請以 Volvo Cars Taiwan / 國際富豪汽車最新公告為準。</div>
   </section>

   <section class="sv-card">
     <h3 class="sv-title">延長保固方案</h3>
     <div class="sv-grid">
       <div class="sv-kpi"><h3>VOLVO 新車</h3><ul><li>新車掛牌後 <b>30 個月內</b> 且里程 <b>10 萬公里內</b>，可加購第 4 至第 5 年延長保固。</li><li>已具備第 4 年延長保固者，須於車齡 <b>48 個月內</b> 且里程 <b>15 萬公里內</b>，方可加購第 5 年延長保固。</li></ul></div>
       <div class="sv-kpi"><h3>VOLVO SELEKT</h3><ul><li>掛牌後 <b>36 個月內</b> 且里程 <b>10 萬公里內</b>，可加購第 4 至第 5 年延長保固。</li><li>已具備第 4 年延長保固者，須於車齡 <b>48 個月內</b> 且里程 <b>15 萬公里內</b>，方可加購第 5 年延長保固。</li></ul></div>
     </div>
     <h4 class="sv-sub">自用小客車延長保固售價</h4>
     <div class="sv-table-wrap"><table class="sv-table"><thead><tr><th rowspan="2">車型</th><th colspan="2">第 4 年</th><th rowspan="2">第 5 年<br>掛牌 48 個月內<br>加購金額</th><th colspan="2">第 4+5 年</th></tr><tr><th>掛牌 3 個月內<br>單購優惠價</th><th>掛牌 3～30 個月<br>單購金額</th><th>掛牌 3 個月內<br>合購優惠價</th><th>掛牌 3～30 個月<br>合購金額</th></tr></thead><tbody><tr><th>S60 / V60</th><td>48,017</td><td>56,291</td><td>70,371</td><td>95,750</td><td>116,424</td></tr><tr><th>XC40 / XC60</th><td>55,052</td><td>64,313</td><td>75,516</td><td>105,462</td><td>123,974</td></tr><tr><th>S90 / XC90 / V90 Cross Country</th><td>74,351</td><td>87,906</td><td>98,847</td><td>142,485</td><td>168,557</td></tr></tbody></table></div>
     <h4 class="sv-sub">VOLVO SELEKT 延長保固售價</h4>
     <div class="sv-table-wrap"><table class="sv-table" style="min-width:620px"><thead><tr><th>車型</th><th>第 4 年<br>掛牌 36 個月內<br>單購金額</th><th>第 5 年<br>掛牌 48 個月內<br>加購金額</th></tr></thead><tbody><tr><th>S60 / V60</th><td>52,752</td><td>70,371</td></tr><tr><th>XC40 / XC60</th><td>61,121</td><td>75,516</td></tr><tr><th>S90 / XC90 / V90 Cross Country</th><td>81,428</td><td>98,847</td></tr></tbody></table></div>
     <ul class="sv-list"><li>自 2025/06/01 起生效。</li><li>客戶需依車主手冊進行定期保養，方適用延長保固。</li><li>Uber、計程車、日租車等營業車不適用延長保固專案。</li><li>若車輛取得延保後轉作營業或租賃用途，原延保即終止且不得要求退費。</li><li>已擁有延保之車輛，如里程超過 20 萬公里(含)或轉為營業 / 租賃用途，視同延保契約終止。</li></ul>
   </section>

   <section class="sv-card">
     <h3 class="sv-title">純電動車 4 年 8 萬免費定期保養項目</h3>
     <div class="sv-maint-grid">
       <div>
         <div class="sv-table-wrap"><table class="sv-table" style="min-width:760px"><thead><tr><th colspan="2">保養間距</th><th>15,000</th><th>30,000</th><th>45,000</th><th>60,000</th><th>75,000～80,000</th></tr><tr><th>保養時間(年)</th><th></th><th colspan="5">1～4 年</th></tr></thead><tbody><tr><th rowspan="9">基礎定期免費保養</th><th>保養檢查(註一)</th><td></td><td>C</td><td></td><td>C</td><td></td></tr><tr><th>冷氣濾芯</th><td></td><td>R</td><td></td><td>R</td><td></td></tr><tr><th>補胎劑更換</th><td></td><td></td><td></td><td></td><td>R</td></tr><tr><th>前雨刷(註二)</th><td></td><td>R</td><td>R</td><td>R</td><td>R</td></tr><tr><th>後雨刷(註二，適用 EX30 & EX40)</th><td></td><td>R</td><td>R</td><td>R</td><td>R</td></tr><tr><th>鏡頭功能清潔</th><td></td><td>C</td><td></td><td>C</td><td></td></tr><tr><th>電動馬達齒輪油更換(適用 EX30)</th><td></td><td></td><td></td><td></td><td>R</td></tr><tr><th>12V 電池免費檢查</th><td>C</td><td>C</td><td>C</td><td>C</td><td>C</td></tr><tr><th>高壓電池性能評估與冷卻系統液位免費檢查</th><td>C</td><td>C</td><td>C</td><td>C</td><td>C</td></tr></tbody></table></div>
         <div class="sv-note">C：檢查／R：更換。此表依你提供的圖卡整理；若遇官方專案更新，請以原廠最新公告為準。</div>
       </div>
       <div class="sv-maint-box"><h4>說明重點</h4><ul><li><b>保養檢查(註一)</b>：包含胎紋、胎壓、來令片、碟盤、煞車相關管路、冷卻液高度及冰點確認、雨刷水高度、煞車油吸水性檢查等。</li><li><b>免費保養(註二)</b>：包含 2 次免費保養檢查、4 次免費前雨刷更換、5 次免費高壓電池性能評估與檢查。</li><li><b>專案備註(註三)</b>：4 年 8 萬公里免費保養專案，必須依指定保養間隔或里程執行，國際富豪汽車保留更改或取消權利。</li></ul></div>
     </div>
   </section>

   <section class="sv-card safety-graphic">
     <h3 class="sv-title">VOLVO 全方位安全科技</h3>
     <div class="safety-timeline"><div class="safety-pill">一般狀況</div><div class="safety-pill">突發狀況</div><div class="safety-pill">危急狀況</div><div class="safety-pill">碰撞發生</div></div>
     <div class="safety-flow">
       <div class="safety-step" style="--bar:#6b8798"><span class="safety-mini">輔助行車</span><h4>一般狀況</h4><p>平時提升行車便利性與穩定性。</p><ul><li>PAII 智能駕駛輔助系統</li><li>HDC 陡坡緩降控制系統</li><li>HSA 陡坡起步輔助系統</li><li>ACC 主動車距控制巡航系統</li><li>AHB 主動適路性照明系統</li><li>BLIS 駕駛視覺盲點資訊系統(含轉向輔助)</li><li>RSI 路標顯示暨速限警示系統</li></ul></div>
       <div class="safety-step" style="--bar:#f0a06a"><span class="safety-mini">警示駕駛</span><h4>突發狀況</h4><p>先提醒駕駛注意異常風險，爭取反應時間。</p><ul><li>LDW 車道偏離警示系統</li><li>CVW 車輛逼近警示系統</li><li>ESC 電子車身穩定控制系統</li><li>RCWFAB 後方來車碰撞預防警示暨主動煞車系統</li><li>DAC 駕駛疲勞警示系統</li><li>iTPMS 胎壓偵測暨警示系統</li><li>LKA 車道維持輔助系統</li></ul></div>
       <div class="safety-step" style="--bar:#ea6a55"><span class="safety-mini">啟動主動輔助</span><h4>危急狀況</h4><p>當風險更高時，系統介入輔助轉向或煞車。</p><ul><li>RCWFAB 後方來車碰撞預防警示暨主動煞車系統</li><li>CTA 倒車車側警示系統暨主動煞車系統</li><li>Oncoming Lane Mitigation 對向來車閃避輔助系統暨主動煞車</li><li>交叉路口安全偵測暨主動煞車系統</li><li>大型動物偵測暨完全主動煞車系統</li><li>RSC 車體翻滾穩定控制系統</li><li>PD&FAB 行人偵測暨完全主動煞車系統</li><li>CDFAB 單車偵測暨完全主動煞車系統</li><li>RAB 後方偵測暨主動煞車系統</li></ul></div>
       <div class="safety-step" style="--bar:#c4454f"><span class="safety-mini">降低傷害</span><h4>碰撞發生</h4><p>碰撞難以避免時，盡量保護乘員並減輕傷害。</p><ul><li>ERR 電子控制安全帶預先緊縮系統</li><li>SIPS 側撞防護系統</li><li>WHIPS 頸椎撞擊防護系統</li><li>PACOS 乘客座安全防護氣囊關閉系統</li><li>Run-off Road Mitigation 衝出路面安全防護及輔助系統</li></ul></div>
     </div>
     <div class="safety-legend">整理方式已將原始摺頁改寫成平坦、清晰的說明圖，方便展間解說。實際配備與作動邏輯仍需依各車型、年式與臺灣官方規格為準。</div>
   </section>
 </div>`;
 host.querySelectorAll('.sv-maint-grid .sv-table tbody td').forEach(cell=>{if(/^[CR]$/.test(cell.textContent.trim()))cell.classList.add('sv-mark');});
}

const style=document.createElement('style');style.textContent="/* Ownership / safety extension */\n.sv-wrap{display:grid;gap:16px}\n.sv-card{background:#fff;border:1px solid #d8e1e6;border-radius:16px;padding:16px;box-shadow:0 4px 18px rgba(10,34,48,.06)}\n.sv-hero{background:linear-gradient(135deg,#f6fafc,#eef5f8)}\n.sv-hero h2{margin:0 0 8px;color:#14324b;font-size:28px}\n.sv-hero p{margin:0;color:#4f6877;line-height:1.7}\n.sv-note{font-size:12px;color:#607483;line-height:1.7;margin-top:8px}\n.sv-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}\n.sv-kpi{background:#f8fbfc;border:1px solid #e1eaef;border-radius:14px;padding:14px}\n.sv-kpi h3{margin:0 0 6px;font-size:18px;color:#16354d}\n.sv-kpi ul{margin:8px 0 0 18px;padding:0;line-height:1.7;color:#395260}\n.sv-title{margin:0 0 12px;font-size:24px;color:#16354d}\n.sv-sub{margin:14px 0 8px;font-size:18px;color:#183a53}\n.sv-table-wrap{overflow:auto;border:1px solid #dbe4e9;border-radius:14px}\n.sv-table{width:100%;border-collapse:collapse;min-width:880px;background:#fff}\n.sv-table th,.sv-table td{border:1px solid #dbe4e9;padding:10px 8px;text-align:center;font-size:14px;line-height:1.45}\n.sv-table thead th{background:#eff5f8;color:#14324b;font-weight:700}\n.sv-table tbody th{background:#f8fbfc;color:#183a53;text-align:left;white-space:nowrap}\n.sv-list{margin:10px 0 0 18px;padding:0;color:#425b68;line-height:1.75}\n.sv-tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}\n.sv-tag{background:#edf5f8;color:#17364d;border:1px solid #d3e1e7;border-radius:999px;padding:6px 10px;font-size:12px}\n.sv-maint-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:16px}\n.sv-maint-box{background:#f8fbfc;border:1px solid #e1eaef;border-radius:14px;padding:14px}\n.sv-maint-box h4{margin:0 0 8px;color:#183a53;font-size:17px}\n.sv-maint-box ul{margin:0 0 0 18px;padding:0;line-height:1.7;color:#425b68}\n.safety-graphic{background:linear-gradient(180deg,#f9fbfc 0%,#fff 100%)}\n.safety-flow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:10px}\n.safety-step{border-radius:14px;padding:14px;border:1px solid #dde7ec;background:#fff;position:relative;overflow:hidden}\n.safety-step:before{content:'';position:absolute;left:0;top:0;right:0;height:6px;background:var(--bar,#8ca7b5)}\n.safety-step h4{margin:6px 0 6px;font-size:18px;color:#17364d}\n.safety-step p{margin:0 0 8px;color:#617482;font-size:13px}\n.safety-step ul{margin:0 0 0 18px;padding:0;color:#394f5c;line-height:1.65}\n.safety-mini{display:inline-flex;align-items:center;gap:7px;font-size:12px;color:#4b6576;font-weight:700;background:#f2f7f9;border:1px solid #dde7ec;border-radius:999px;padding:6px 10px}\n.safety-timeline{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 12px}\n.safety-pill{flex:1 1 140px;min-width:140px;background:#fff;border:1px solid #dbe5ea;border-radius:999px;padding:10px 12px;font-weight:700;color:#17364d;text-align:center;position:relative}\n.safety-pill:not(:last-child)::after{content:'→';position:absolute;right:-14px;top:50%;transform:translateY(-50%);color:#89a1af;background:#fff;padding:0 4px}\n.safety-legend{font-size:12px;color:#607483;line-height:1.7;margin-top:10px}\n@media (max-width:980px){.sv-grid,.sv-maint-grid,.safety-flow{grid-template-columns:1fr}.safety-pill:not(:last-child)::after{display:none}}\n";style.textContent+="\n/* Readability and responsive layout adjustments: warranty prices and EV maintenance. */\n.sv-wrap .sv-table{background:#ffffff!important;color:#173449!important}\n.sv-wrap .sv-table tbody td{color:#16354b!important;opacity:1!important;font-weight:700!important;background:#fff!important;text-shadow:none!important}\n.sv-wrap .sv-table tbody th{color:#17354a!important;opacity:1!important;background:#f5f8fa!important;font-weight:700!important}\n.sv-wrap .sv-table thead th{color:#17354a!important;opacity:1!important;background:#edf3f6!important}\n.sv-wrap .sv-table tbody td.sv-mark{color:#164c63!important;font-size:15px!important;letter-spacing:.02em}\n.sv-wrap .sv-maint-grid{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:12px!important}\n.sv-wrap .sv-maint-grid>div{min-width:0!important}\n.sv-wrap .sv-maint-grid .sv-maint-box{width:100%;max-width:none;box-sizing:border-box;padding:18px 20px;background:#f2f7fa}\n.sv-wrap .sv-maint-grid .sv-maint-box h4{font-size:18px;margin-bottom:10px}\n.sv-wrap .sv-maint-grid .sv-maint-box ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:10px 26px;margin-left:18px}\n.sv-wrap .sv-maint-grid .sv-maint-box li{overflow-wrap:anywhere;line-height:1.75;font-size:14px}\n.sv-wrap .sv-maint-grid .sv-table-wrap{width:100%;max-width:100%;overflow-x:auto}\n.sv-wrap .sv-maint-grid .sv-note{margin-top:10px}\n@media(max-width:640px){.sv-wrap .sv-maint-grid .sv-maint-box ul{grid-template-columns:1fr}.sv-wrap .sv-maint-grid .sv-maint-box{padding:14px}}\n";document.head.appendChild(style);
if(document.readyState='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
