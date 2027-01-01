const tabs=['overview','dashboards','controls','activity','settings'];
const icons=['view-dashboard-outline','view-grid-outline','gesture-tap','calendar-clock','cog-outline'];
function ranking(items){
 const max=items[0]?.[1]||1;
 return items.map(([name,value])=>`<div class="rank"><div class="flex"><span>${esc(name)}</span><b>${value}</b></div><div class="bar"><div style="width:${value*100/max}%"></div></div></div>`).join('');
}
function chart(data,lang){
 const hourly=data.period===1,max=Math.max(1,...data.series);
 return `<div class="chart">${data.series.map((count,i)=>{
 const date=new Date(data.start+'T12:00:00');date.setDate(date.getDate()+i);
 const label=hourly?i+'h':date.toLocaleDateString(lang,{day:'numeric',month:'short'});
 return `<div title="${esc(label)} · ${count}"><small>${count}</small><span style="height:${Math.max(2,80*count/max)}px"></span><small>${esc(label)}</small></div>`;
 }).join('')}</div>`;
}
function heatmap(data,lang){
 const max=Math.max(1,...data.heat);
 return `<div class="heat">${Array.from({length:7},(_,i)=>{
 const day=new Date(2026,0,5+i).toLocaleDateString(lang,{weekday:'short'});
 return `<div class="heatline"><small>${esc(day)}</small>${data.heat.slice(i*12,i*12+12).map((count,j)=>`<div tabindex="0" aria-label="${esc(day)} ${j*2}h · ${count}" title="${esc(day)} ${j*2}h · ${count}" style="--level:${.08+.92*count/max}">${count||''}</div>`).join('')}</div>`;
 }).join('')}<div class="flex"><small>00 h</small><small>06 h</small><small>12 h</small><small>18 h</small><small>24 h</small></div></div>`;
}
class AnalyticsCard extends Shell{
 static getStubConfig(){return {}}
 constructor(){
  super();this.period=7;this.tab=0;this.ticket=0;
  this.el.addEventListener('change',ev=>{
   if(ev.target.name==='period'){this.period=Number(ev.target.value);this.refresh()}
  });
  this.el.addEventListener('click',ev=>{
    const button=ev.target.closest('button');
    if(!button)return;
    if(button.dataset.tab!==undefined){
      this.tab=Number(button.dataset.tab);
      if(this.panelMode&&location.pathname.startsWith('/dashboard-analytics'))history.replaceState(history.state,'','#'+tabs[this.tab]);
      this.el.scrollTop=0;this.render();
    }
    if(button.dataset.op)this.save(button.dataset.op);
  });
 }
 set hass(h){
  const changed=this.h?.connection!==h.connection||this.h?.user?.id!==h.user?.id||this.h?.user?.is_admin!==h.user?.is_admin;
  this.h=h;
  if(changed){this.data=null;this.ticket++;this.refresh()}
  this.render();
 }
 get hass(){return this.h}
 connectedCallback(){
   this.timer=window.setInterval(()=>{if(this.tab!==4&&document.visibilityState==='visible')this.refresh()},30000);
   if(this.h)this.refresh();
 }
 disconnectedCallback(){clearInterval(this.timer);this.ticket++}
 async refresh(){
   if(!this.h?.user?.is_admin)return;
   const ticket=++this.ticket;
   try{
    const data=await this.h.callWS({type:'dashboard_analytics/report',period:this.period});
    if(ticket!==this.ticket)return;
    this.data=data;this.error=false;
   }catch{if(ticket!==this.ticket)return;this.error=true;this.data=null}
   this.render();
 }
 body(data,t){
  const top=`<div class="stat"><div><small>${esc(t.views)}</small><div class="num">${data.visits}</div></div><div><small>${esc(t.controls)}</small><div class="num">${data.actions}</div></div></div>`;
  if(this.tab===1)return ranking(data.ranking)+`<h2>${esc(t.views)}</h2>`+ranking(data.views);
  if(this.tab===2)return ranking(data.controls)||esc(t.empty);
  if(this.tab===3)return heatmap(data,this.h.language);
  if(this.tab===4)return this.settings(data,t);
  return `<div class="tile">${top}${chart(data,this.h.language)}</div>${ranking(data.views.slice(0,5))||esc(t.empty)}`;
 }
 render(){
  if(!this.cfg||!this.h)return;
  const t=words(this.h,this),d=this.data;
  if(!this.h.user?.is_admin||!d){
   this.fill(`<section>${esc(!this.h.user?.is_admin?t.admin:this.error?t.error:'…')}</section>`);return;
  }
  const brief=this.mini&&!this.expanded;
  const period=`<select name="period" aria-label="${esc(t.period)}">${[1,7,30].filter(n=>n<=d.days).map(n=>`<option value="${n}" ${d.period===n?'selected':''}>${n} ${esc(t.days)}</option>`).join('')}</select>`;
  const name=this.panelMode?t[tabs[this.tab]]:this.cfg.title||t.overview;
  const graphics=[
    '<path d="M233 49h57m-57-10h35m-35-10h45" stroke="#27a59e" stroke-width="5"/>',
    '<g fill="#7664d3"><circle cx="255" cy="40" r="13"/><circle cx="296" cy="40" r="13"/></g><path d="M251 40h8m-4-4v8m37-4h8" stroke="white" stroke-width="2"/>',
    '<path d="M240 30h68m-68 10h68m-68 10h68" stroke="#8b9bc9" stroke-width="3"/><g fill="#785ae7"><circle cx="254" cy="30" r="5"/><circle cx="285" cy="40" r="5"/><circle cx="270" cy="50" r="5"/></g>'
  ];
  const image=graphics[this.tab===4?2:this.tab-1];
  const scene=this.tab===3?HEAT:image?SCENE.replace(/<path d="M233 35h73.*?\n/,'').replace('<rect x="326"', '<rect x="228" y="21" width="97" height="40" fill="var(--screen)"/>'+image+'<rect x="326"'):SCENE;
  const glyphs=['M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v5H4zM14 15h6v5h-6z','M3 4h18v13H3zM8 21h8M12 17v4','M4 4l6 16 3-7 7-3Z','M3 12h4l3-8 4 16 3-8h4','M4 6h16M4 12h16M4 18h16M8 4v4M16 10v4M10 16v4'];
  const head=header(this.cfg,t,name,brief?`${d.visits} · ${t.views}`:d.enabled?t.active:t.paused,this.dark,this.mini,this.expanded,scene).replace('<i>▥</i>',this.panelMode?`<i><svg style="position:static;width:22px;height:22px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${glyphs[this.tab]}"/></svg></i>`:'<i>▥</i>');
  // The dashboard of the cards draws itself while the collection is on.
  const live=d.enabled&&!this.panelMode?head.replace('<header class="','<header class="live '):head;
  const nav=this.panelMode?this.navigation(t):'';
  const content=this.tab===4?'':`<div class="flex"><b>${esc(t.local)}</b>${period}</div>`;
  this.fill(`<div class="sticky">${live}${nav}</div>`+(brief?'':`<section>${content}${this.body(d,t)}</section>`));
 }
}
class Mini extends AnalyticsCard{mini=true}
register(AnalyticsCard,Mini);
