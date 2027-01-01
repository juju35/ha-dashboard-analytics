const DASHBOARD_ANALYTICS_PANEL_VERSION = '1.0.0';
class DashboardAnalyticsPanel extends AnalyticsCard{
 constructor(){
  super();this.panelMode=true;
  this.tab=Math.max(0,tabs.indexOf(location.hash.slice(1)));this.cfg={...DEFAULTS};this.el.dataset.panel='';
  this.el.addEventListener('scroll',()=>this.el.classList.toggle('fold',this.el.scrollTop>1),{passive:true});
 }
 connectedCallback(){this.setAttribute("data-panel-host","");super.connectedCallback()}
 navigation(t){
  return `<nav><ha-menu-button></ha-menu-button>${tabs.map((key,i)=>`<button data-tab="${i}" title="${esc(t[key])}" aria-label="${esc(t[key])}" aria-pressed="${this.tab===i}"><ha-icon icon="mdi:${icons[i]}"></ha-icon><span>${esc(t[key])}</span></button>`).join('')}</nav>`;
 }
 settings(d,t){
  return `<div class="tile settings">
  <p>${esc(t.notice)}</p>
  <label><input id="enabled" type="checkbox" ${d.enabled?'checked':''}>${esc(t.active)}</label>
  <label>${esc(t.dashboards)}<input id="boards" type="text" placeholder="lovelace, dashboard-home" value="${esc(d.dashboards.join(', '))}"></label>
  <label>${esc(t.retention)} <select id="days">${[1,7,30].map(n=>`<option value="${n}" ${d.days===n?'selected':''}>${n} ${esc(t.days)}</option>`).join('')}</select></label>
  <label><input id="hidden" type="checkbox" ${d.hidden?'checked':''}>${esc(t.hide)}</label>
  <label><input id="tall" type="checkbox" ${d.tall?'checked':''}>${esc(t.tall)}</label>
  <div class="flex"><button data-op="settings">${esc(t.save)}</button><button data-op="clear">${esc(t.clear)}</button></div>
  <output role="status"></output></div>`;
 }
 async save(op){
  const get=id=>this.el.querySelector('#'+id);
  const t=words(this.h,this);
  if(op==='clear'&&!window.confirm(t.clear+' ?'))return;
  const msg={type:'dashboard_analytics/'+op};
  const output=this.el.querySelector('output');
  if(op==='settings'){
   const names=Array.from(new Set(get('boards').value.split(',').map(s=>s.trim()).filter(Boolean)));
   if((get('enabled').checked&&!names.length)||!names.every(safePart)||names.length>20){output.textContent=t.error;return}
   Object.assign(msg,{enabled:get('enabled').checked,dashboards:names,days:Number(get('days').value),tall:get('tall').checked,hidden:get('hidden').checked});
  }
  try{
   await this.h.callWS(msg);
   if(this.tab===4){this.el.querySelector('.settings')?.remove();this.last=null}
   await this.refresh();
   const status=this.el.querySelector('output');
   if(status)status.textContent='✓ '+t.save;
  }catch{output.textContent=t.error}
 }
 formLocked(){
  const form=this.el.querySelector('.settings');
  if(!form)return false;
  return form.contains(this.shadowRoot.activeElement)||[...form.querySelectorAll('input,option')].some(item=>
    item.tagName==='OPTION'?item.selected!==item.defaultSelected:item.type==='checkbox'?item.checked!==item.defaultChecked:item.value!==item.defaultValue);
 }
 languageLoaded(){this.render()}
 render(){
  if(this.tab===4&&this.h?.user?.is_admin&&this.formLocked())return;
  super.render();
  this.el.classList.toggle('no-head',!!this.data?.hidden);
  this.el.classList.toggle('tall',!!this.data?.tall);
  this.el.classList.toggle('fold',this.el.scrollTop>1);
  const menu=this.el.querySelector('ha-menu-button');if(menu)menu.hass=this.h;
 }
}
customElements.define("dashboard-analytics-panel",DashboardAnalyticsPanel);
