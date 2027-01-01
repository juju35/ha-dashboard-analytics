// Only aggregate dashboard route slugs and explicitly labelled, trusted activations.
const safePart=s=>/^[a-zA-Z0-9_-]{1,64}$/.test(s);
function route(path){
 const parts=path.split('/').filter(Boolean);
 if(parts.length<1||parts.length>2||!parts.every(safePart))return null;
 return {dashboard:parts[0],view:parts[1]||'0'};
}
function sidebar(total){
 let root=document;
 for(const tag of ['home-assistant','home-assistant-main','ha-drawer','ha-sidebar']){
   const next=root.querySelector(tag);
   if(next?.shadowRoot)root=next.shadowRoot;
 }
 const host=root.querySelector('[id="sidebar-panel-dashboard-analytics"],a[href="/dashboard-analytics"]');
 if(!host)return;
 let node=host.querySelector('[data-usage]');
 if(!total){node?.remove();return}
 if(!node){
  node=document.createElement('span');node.dataset.usage='';node.slot='end';
  node.style.cssText='padding:1px 7px;border-radius:20px;background:var(--primary-color);color:var(--text-primary-color);font-size:11px';
  host.append(node);
 }
 node.textContent=String(total);
}
function observe(){
 let current=null,checked=0,generation=0,pending=new Map(),connection=null;
 const app=()=>document.querySelector('home-assistant')?.hass;
 const visible=()=>document.visibilityState==='visible'&&window.top===window;
 const active=()=>current?.enabled&&visible()&&connection===app()?.connection;
 const badge=document.createElement('button');
 badge.style.cssText='position:fixed;bottom:calc(10px + env(safe-area-inset-bottom));right:10px;z-index:5;font:600 12px system-ui;border-radius:20px;padding:4px 9px;border:1px solid var(--primary-color);color:var(--primary-text-color);background:var(--card-background-color,#fff);cursor:pointer';
 let paused=false;
 function indicator(){
  if(!current?.enabled){badge.remove();return}
  badge.textContent=paused?'Ⅱ Analytics':'● Analytics';
  badge.title=paused?'▶ Analytics':'Ⅱ Analytics';
  badge.setAttribute('aria-pressed',String(!paused));
  if(!badge.isConnected)document.body.append(badge);
 }
 function flush(){
  if(!pending.size||!current||!connection)return;
  const items=Array.from(pending,([control,count])=>({control,count}));
  pending.clear();
  connection.sendMessagePromise({type:'dashboard_analytics/count',dashboard:current.dashboard,view:current.view,revision:current.revision,items}).catch(()=>{});
 }
 function enqueue(label){
  if(paused||!active())return;
  pending.set(label,(pending.get(label)||0)+1);
  if(pending.size>=16||pending.get(label)>=25)flush();
 }
 badge.onclick=()=>{paused=!paused;pending.clear();indicator()};
 async function sync(){
  const h=app(), r=route(location.pathname);
  const supported=h&&r&&h.panels?.[r.dashboard]?.component_name==='lovelace';
  if(!visible()){flush();checked=0;return}
  if(!supported||!h.connection){
   if(current){flush();current=null;indicator()}
   generation++;return;
  }
  const changed=connection!==h.connection||current?.dashboard!==r.dashboard||current?.view!==r.view;
  if(!changed&&Date.now()-checked<30000)return;
  const token=++generation;
  if(changed){
   flush();current={...r,enabled:false};connection=h.connection;indicator();
  }
  const prev=current.enabled;
  checked=Date.now();
  try{
   const status=await h.callWS({type:'dashboard_analytics/status',dashboard:r.dashboard});
   if(token!==generation||!visible()||connection!==app()?.connection)return;
   current={...r,...status};
   if(!status.enabled)pending.clear();
   indicator();
   if(changed||!prev)enqueue('');
  }catch{if(generation===token){current.enabled=false;pending.clear();indicator()}}
 }
 window.addEventListener('location-changed',sync);
 window.addEventListener('popstate',sync);
 window.addEventListener('pagehide',flush);
 document.addEventListener('visibilitychange',sync);
 let latest=0;
 window.setInterval(()=>{
  flush();sync();
  const h=app();
  if(!h?.user?.is_admin){sidebar(0);return}
  if(visible()&&Date.now()-latest>=60000){
    latest=Date.now();
    h.callWS({type:'dashboard_analytics/report',period:1}).then(d=>sidebar(app()?.user?.is_admin&&d.enabled?d.visits:0)).catch(()=>sidebar(0));
  }
 },5000);
 sync();
 return label=>{
  const r=route(location.pathname);
  if(r&&current?.dashboard===r.dashboard&&current.view===r.view)enqueue(label);
 };
}
const record=typeof document.querySelector==='function'&&window.top===window?observe():()=>{};
class TrackedCard extends HTMLElement{
 setConfig(config){
  if(!config?.card?.type||config.card.type==='custom:dashboard-analytics-tracked-card'||!config.label?.trim()||!/^[-\p{L}\p{N}_ .]{1,48}$/u.test(config.label))throw Error('label / card');
  this.cfg=config;
  this.child=null;
  this.replaceChildren();
  window.loadCardHelpers().then(helpers=>{
   if(config!==this.cfg)return;
   const card=helpers.createCardElement(config.card);
   this.child=card;
   if(this.h)card.hass=this.h;
   card.addEventListener('click',event=>{
    if(!event.isTrusted||event.composedPath().some(el=>el.localName==='hui-card-preview'||el.localName==='hui-card-picker'||el.localName==='hui-dialog-edit-card'))return;
    if(document.querySelector('home-assistant')?.hass?.lovelace?.editMode)return;
    record(config.label.trim());
   },true);
   this.replaceChildren(card);
  });
 }
 set hass(h){this.h=h;if(this.child)this.child.hass=h}
 getCardSize(){return this.child?.getCardSize?.()||1}
 getGridOptions(){return this.child?.getGridOptions?.()||{columns:12}}
}
customElements.define('dashboard-analytics-tracked-card',TrackedCard);
