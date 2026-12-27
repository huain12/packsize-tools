
const FACTOR={mm:1,cm:10,in:25.4};
function fmt(n){return Math.round(n*100)/100}
function calc(tool,v){ // v in mm (price/qty raw)
 if(tool==='magnetic-rigid-box-wrap-calculator'){const netW=v.length+2*v.height,netD=v.width+2*v.height;return{results:[['Board cutting net',netW,netD],['Wrapping paper',netW+2*v.allowance,netD+2*v.allowance],['Short wall panel',v.width-2*v.thickness,v.height],['Base panel',v.length,v.width]],layout:{w:netW+2*v.allowance,h:netD+2*v.allowance,rects:[['Wrap paper',0,0,netW+2*v.allowance,netD+2*v.allowance,'#fde68a'],['Board net',v.allowance,v.allowance,netW,netD,'#fdba74'],['Base',v.allowance+v.height,v.allowance+v.height,v.length,v.width,'#5eead4']]}}}
 if(tool==='paper-shopping-bag-sheet-calculator'){const w=2*(v.width+v.depth)+v.sideGlue,h=v.height+v.topFold+v.depth/2+v.bottomGlue;return{results:[['Paper sheet',w,h],['Front panel',v.width,v.height],['Gusset panel',v.depth,v.height]],layout:{w,h,rects:[['Sheet',0,0,w,h,'#fde68a'],['Front',v.depth,v.topFold,v.width,v.height,'#5eead4'],['Back',v.depth+v.width+v.depth,v.topFold,v.width,v.height,'#fdba74']]}}}
 if(tool==='box-lid-and-base-calculator'){const bw=v.length+2*v.baseHeight,bd=v.width+2*v.baseHeight,lidL=v.length+2*v.thickness+2*v.clearance,lidW=v.width+2*v.thickness+2*v.clearance,lw=lidL+2*v.lidHeight,ld=lidW+2*v.lidHeight;return{results:[['Base cutting net',bw,bd],['Lid cutting net',lw,ld],['Lid inside',lidL,lidW]],layout:{w:Math.max(bw,lw),h:bd+ld+20,rects:[['Base net',0,0,bw,bd,'#5eead4'],['Lid net',0,bd+20,lw,ld,'#fdba74']]}}}
 if(tool==='envelope-paper-cutting-calculator'){const w=v.cardWidth+2*v.clearance+2*v.sideGlue,h=v.cardHeight+2*v.clearance+v.flap+v.bottomGlue;return{results:[['Paper to cut',w,h],['Finished envelope',v.cardWidth+2*v.clearance,v.cardHeight+2*v.clearance],['Top flap',v.cardWidth+2*v.clearance,v.flap]],layout:{w,h,rects:[['Paper',0,0,w,h,'#fde68a'],['Card area',v.sideGlue+v.clearance,v.flap+v.clearance,v.cardWidth,v.cardHeight,'#5eead4']]}}}
 if(tool==='table-tent-card-fold-calculator'){const len=2*v.panelHeight+2*v.foot;return{results:[['Sheet size',v.width,len],['Score lines from one end',null,null,[v.foot,v.foot+v.panelHeight,v.foot+2*v.panelHeight]],['Each face',v.width,v.panelHeight]],layout:{w:v.width,h:len,rects:[['Foot',0,0,v.width,v.foot,'#fdba74'],['Front',0,v.foot,v.width,v.panelHeight,'#5eead4'],['Back',0,v.foot+v.panelHeight,v.width,v.panelHeight,'#93c5fd'],['Foot',0,v.foot+2*v.panelHeight,v.width,v.foot,'#fdba74']]}}}
 if(tool==='packaging-material-estimator'){const sheets=Math.ceil(v.quantity/v.perSheet*(1+v.waste/100)),cost=sheets*v.sheetPrice,area=sheets*v.sheetWidth*v.sheetHeight/1e6;return{results:[['Sheets needed',null,null,sheets],['Total material cost',null,null,fmt(cost)],['Cost per unit',null,null,fmt(cost/v.quantity)],['Total sheet area (m²)',null,null,fmt(area)]],layout:{w:v.sheetWidth,h:v.sheetHeight,rects:[['Sheet',0,0,v.sheetWidth,v.sheetHeight,'#fde68a']]}}}
 throw new Error('unknown tool')}
function svgString(layout,unit){const f=FACTOR[unit],W=layout.w,H=layout.h,pad=Math.max(W,H)*.08;let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${W+2*pad} ${H+2*pad}" role="img" aria-label="Cutting layout">`;for(const [label,x,y,w,h,c] of layout.rects){s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" fill-opacity=".55" stroke="#334155" stroke-width="${Math.max(W,H)/220}"/><text x="${x+w/2}" y="${y+h/2}" text-anchor="middle" font-size="${Math.max(W,H)/24}" fill="#111827">${label}</text>`}s+=`<text x="${W/2}" y="${-pad/3}" text-anchor="middle" font-size="${Math.max(W,H)/22}" fill="currentColor">${fmt(W/f)} ${unit}</text><text x="${-pad/2}" y="${H/2}" text-anchor="middle" transform="rotate(-90 ${-pad/2} ${H/2})" font-size="${Math.max(W,H)/22}" fill="currentColor">${fmt(H/f)} ${unit}</text><line x1="0" y1="${H+pad*.55}" x2="100" y2="${H+pad*.55}" stroke="#dc2626" stroke-width="${Math.max(W,H)/180}"/><text x="50" y="${H+pad*.9}" text-anchor="middle" font-size="${Math.max(W,H)/26}" fill="#dc2626">100 mm scale bar</text></svg>`;return s}
if(typeof module!=='undefined')module.exports={calc,svgString,FACTOR,fmt};
if(typeof document!=='undefined'){
 const root=document.documentElement;const saved=localStorage.getItem('packsize-theme');if(saved)root.dataset.theme=saved;
 document.querySelectorAll('[data-theme-toggle]').forEach(b=>b.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('packsize-theme',root.dataset.theme)});
 const search=document.querySelector('#tool-search');if(search)search.oninput=()=>{const q=search.value.toLowerCase();document.querySelectorAll('.card').forEach(c=>c.style.display=c.textContent.toLowerCase().includes(q)?'':'none')};
 const form=document.querySelector('#calc-form');if(form){const tool=form.dataset.tool;let lastSvg='';
  function run(){const unit=document.querySelector('#unit').value,f=FACTOR[unit],v={},err=document.querySelector('#err');err.textContent='';
   for(const input of form.querySelectorAll('input[data-field]')){let n=parseFloat(input.value);if(!isFinite(n)||n<0||(n===0&&input.dataset.field!=='allowance')){err.textContent='Please enter a positive number for every field.';return}v[input.dataset.field]=input.dataset.raw?n:n*f}
   if(tool==='packaging-material-estimator'&&(v.perSheet<1||v.quantity<1)){err.textContent='Quantity and units per sheet must be at least 1.';return}
   const out=calc(tool,v);document.querySelector('#results').innerHTML=out.results.map(r=>`<div class="result"><div>${r[0]}</div><b>${r[3]!==undefined?(Array.isArray(r[3])?r[3].map(x=>fmt(x/f)+' '+unit).join(' · '):r[3]):fmt(r[1]/f)+' × '+fmt(r[2]/f)+' '+unit}</b></div>`).join('');
   lastSvg=svgString(out.layout,unit);document.querySelector('#preview').innerHTML=lastSvg}
  form.addEventListener('submit',e=>{e.preventDefault();run()});form.addEventListener('input',run);
  document.querySelector('#reset').onclick=()=>{form.reset();run()};
  document.querySelector('#download-svg').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lastSvg],{type:'image/svg+xml'}));a.download=tool+'-template.svg';a.click();URL.revokeObjectURL(a.href)};
  document.querySelector('#print').onclick=()=>window.print();run()}
}

/* Adsterra ads (huain12.github.io, approved) */
if(typeof document!=='undefined'){(function(){
var slots=[].slice.call(document.querySelectorAll('[data-ad-slot],.ad-slot,.ad-placeholder'));
slots=slots.filter(function(s,i){return slots.indexOf(s)===i});
if(!slots.length){var d=document.createElement('div');d.setAttribute('data-ad-slot','auto');var f=document.querySelector('footer');if(f&&f.parentNode)f.parentNode.insertBefore(d,f);else document.body.appendChild(d);slots=[d]}
function prep(s){s.innerHTML='';s.style.border='none';s.style.background='transparent';s.style.textAlign='center';s.style.overflow='hidden';s.style.minHeight='0';s.style.padding='0';return s}
var queue=[];
function banner(slot,key,w,h){queue.push(function(next){prep(slot);window.atOptions={key:key,format:'iframe',height:h,width:w,params:{}};var sc=document.createElement('script');sc.setAttribute('data-cfasync','false');sc.src='https://bauval.org/22/'+key;sc.onload=sc.onerror=next;slot.appendChild(sc)})}
function nativeAd(slot){prep(slot);var c=document.createElement('div');c.id='container-9258b3788e7aa8e4cb4f137ccf185dfb';slot.appendChild(c);var sc=document.createElement('script');sc.async=true;sc.setAttribute('data-cfasync','false');sc.src='https://bauval.org/21/9258b3788e7aa8e4cb4f137ccf185dfb';slot.appendChild(sc)}
slots.forEach(function(slot,i){
 if(i===0&&window.innerWidth>=760)banner(slot,'6755d3ffc65410494851128eed08e20b',728,90);
 else if(i===0)nativeAd(slot);
 else if(i===1)banner(slot,'be7ffe4332e1e87ba5976d1004d75a06',300,250);
 else if(window.innerWidth>=760)banner(slot,'6755d3ffc65410494851128eed08e20b',728,90);
 else prep(slot).style.display='none';
});
(function run(){var fn=queue.shift();if(fn)fn(run)})();
var sb=document.createElement('script');sb.setAttribute('data-cfasync','false');sb.src='https://bauval.org/14/88e8881042755d8248bdf68f71172ccb';document.body.appendChild(sb);
})()}
