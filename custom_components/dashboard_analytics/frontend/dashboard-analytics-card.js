(() => {
if (customElements.get("dashboard-analytics-card")) return;
const DASHBOARD_ANALYTICS_CARD_VERSION = '1.0.0';
const VERSION = DASHBOARD_ANALYTICS_CARD_VERSION;
const CSS = ":host{display:block}*{box-sizing:border-box}.shell{--paper:#fff;--bg:#edf2f7;--ink:#19283b;--sub:#54657b;--line:#dce4ec;--tint:#f4f7fa;--accent:#5450bb;--sky:#e2e4ff;--sun:#ffca66;--cloud:#fff;--hill:#b3daca;--town:#a7b5e1;--ground:#596895;--window:#9fdbda;--screen:#f5fbff;margin:0;background:transparent;color:var(--ink);font:14px/1.45 system-ui,sans-serif}\n.shell.dark{--paper:#1d2737;--bg:#101926;--ink:#edf5ff;--sub:#b0bfd1;--line:#364258;--tint:#263245;--accent:#bab6ff;--sky:#263b57;--sun:#fff2c2;--cloud:#7890ad;--hill:#254752;--town:#345368;--ground:#192f40;--window:#ffe6a1;--screen:#e1eeff}\nmain{max-width:864px;margin:auto}nav,.flex,header,.row,.stat{display:flex;align-items:center;justify-content:space-between;gap:8px}nav{margin:0 0 22px}small,.sub{color:var(--sub);font-size:12px}h1{font-size:22px;letter-spacing:-.7px;margin:0 0 3px}h2{font-size:15px;margin:0 0 10px}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,420px));gap:24px}\narticle{border-radius:16px;background:var(--paper);box-shadow:0 3px 14px #0e254211;overflow:hidden}header{height:90px;position:relative;background:var(--sky);padding:0 14px;justify-content:flex-start;isolation:isolate}header svg{position:absolute;width:100%;height:90px;inset:0;z-index:-2}header:after{content:'';position:absolute;inset:0 0 6px;background:linear-gradient(90deg,var(--paper),transparent 74%);z-index:-1}header b{font-size:17px;letter-spacing:-.5px}i{font-style:normal;color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,transparent);display:grid;place-items:center;width:40px;height:40px;border-radius:50%;font-weight:800;font-size:23px}\nbutton,select{cursor:pointer;border:1px solid var(--line);border-radius:18px;font:inherit;font-size:12px;color:inherit;padding:6px 11px;background:transparent}select{background:var(--paper)}button:hover,button[aria-pressed=true]{color:var(--accent);border-color:currentColor}section{padding:14px}.tile{background:var(--tint);padding:12px;border-radius:10px;margin-top:10px}em{font:600 11px system-ui;color:var(--accent);border-radius:24px;padding:4px 8px;background:color-mix(in srgb,currentColor 10%,transparent);white-space:nowrap}em.unknown{color:var(--sub)}em.close{color:#bb691e}.dark em.close{color:#ffbf75}.row{padding:10px 0;border-bottom:1px solid var(--line)}.row:last-child{border:0}.row button{border:0;padding:0;color:var(--accent);font-weight:600}summary{cursor:pointer;color:var(--accent);font-size:12px;margin-top:8px}details{font-size:13px}.num{font-size:26px;letter-spacing:-1px;font-weight:700}.stat>div{flex:1}.bar{height:7px;background:var(--line);border-radius:8px;overflow:hidden;margin-top:6px}.bar div{height:100%;background:var(--accent);border-radius:8px}.chart{display:flex;gap:9px;align-items:flex-end;margin-top:16px;text-align:center}.chart div{flex:1}.chart span{border-radius:5px 5px 2px 2px;display:block;margin:4px 0;background:#90a6eb}.chart div:nth-child(5) span{background:var(--accent)}.dots{display:grid;grid-template-columns:repeat(12,1fr);gap:4px;margin:8px 0}.dots span{aspect-ratio:1;border-radius:4px;background:var(--accent)}footer{margin-top:20px;font-size:12px;color:var(--sub)}.service{font-weight:650;font-size:13px;color:var(--accent);margin-top:6px}.tags{display:flex;gap:6px;flex-wrap:wrap}\n.shell{--zenith:#acd9ef;--dusk:#fff4d0;--tower:#8db7bb;--roof:#638e9c;--lit:#e9ffff;--pave:#d8d6bc;--lamp:#fff9dd;--glaze:#c1edf1;--wall:#dcb88d;--stone:#fff4d6;--desk:#e0b48b}\n.shell.dark{--zenith:#142349;--dusk:#9f739e;--tower:#364767;--roof:#1c3052;--lit:#ffdb97;--pave:#59697e;--lamp:#ffdf89;--glaze:#ffbd74;--wall:#587673;--stone:#bdd2bc;--desk:#976d57}\n.moon,.dark .day{display:none}.dark .moon{display:inline}\narticle{container-type:inline-size;box-shadow:none;background:transparent}\nheader{overflow:hidden}header svg{width:420px;left:auto;right:0}\nheader:after{background:linear-gradient(90deg,var(--paper) 7%,color-mix(in srgb,var(--paper) 96%,transparent) 38%,transparent 49%)}\n@container(max-width:395px){header i{display:none}header svg{transform-origin:100% 100%;transform:scale(.88)}header{background:var(--zenith)}header:after{background:linear-gradient(90deg,var(--paper) 5%,color-mix(in srgb,var(--paper) 95%,transparent) 38%,transparent 53%)}}\n@container(max-width:348px){header svg{transform:scale(.76)}header b{font-size:15px}header small{font-size:11px}}\n\n.shell{--paper:var(--ha-card-background,var(--card-background-color,#fff));--ink:var(--primary-text-color,#19283b);--sub:var(--secondary-text-color,#54657b)}\nha-card{display:block;overflow:hidden}article{color:inherit}summary{font-weight:550}\nbutton,summary,a,select{touch-action:manipulation}button:focus-visible,summary:focus-visible{outline:2px solid var(--accent)}\na{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}\nheader.plain{height:auto;min-height:60px;background:none}header.plain:after{display:none}\nheader b,header small{display:block;max-width:125px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\nheader small{font-size:11px}header{background:linear-gradient(180deg,var(--zenith),var(--dusk))}\nheader .expand{margin-left:auto;font-size:18px;border:0;color:var(--ink)}\n.tile,.row{overflow-wrap:anywhere}i{flex:none}.row b{min-width:0}b{line-height:1.35}\n@container(max-width:395px){header i{display:none}header{padding:0 10px}.plain i{display:grid}header b{font-size:15px}}\n@container(max-width:340px){.flex{flex-wrap:wrap}header b,header small{max-width:100px}}\n@container(max-width:265px){.plain i{display:none}header svg{opacity:.42}header:after{background:linear-gradient(90deg,var(--paper),transparent)}}\nha-card{background:var(--ha-card-background,var(--card-background-color,#fff))}\narticle.shell{padding:0}header.plain div{flex:1;min-width:0}header.plain b,header.plain small{max-width:100%}\n.rank{margin:14px 0}.chart{overflow:auto;align-items:end;gap:6px;padding:4px 0}.chart>div{min-width:39px}.chart small{white-space:nowrap;font-size:10px}\n.heat{margin-top:16px;overflow-x:auto}.heatline{display:grid;grid-template-columns:42px repeat(12,minmax(18px,1fr));gap:4px;margin:4px 0;align-items:center}\n.heatline div{display:grid;place-items:center;min-height:26px;background:color-mix(in srgb,var(--accent) calc(var(--level)*80%),transparent);border-radius:5px;font-size:11px}\n:host([data-panel-host]){height:100%;display:block}\nha-card:has([data-panel]){background:transparent;box-shadow:none;border:0;border-radius:0;height:100%}\narticle[data-panel]{height:100%;max-height:100dvh;overflow-y:auto;overflow-anchor:none;border-radius:0;scrollbar-gutter:stable}\n[data-panel] .sticky{position:sticky;top:0;z-index:2;background:var(--paper)}\n[data-panel] header{padding-left:22px}[data-panel] header b,[data-panel] header small{max-width:45cqw}\n[data-panel] header small{display:inline-block;background:var(--tint);padding:2px 8px;border-radius:20px}\n[data-panel] nav{padding:6px 12px;gap:5px;margin:0;justify-content:flex-start;overflow:auto}\nnav button{white-space:nowrap;border:0;border-radius:0;border-bottom:2px solid transparent;display:flex;align-items:center;gap:6px}\nnav button[aria-pressed=true]{border-bottom-color:currentColor}ha-icon{--mdc-icon-size:19px}\n[data-panel] section{max-width:940px;background:var(--paper);border-radius:10px;margin:14px auto;padding:20px}\n.settings label{display:flex;gap:10px;align-items:center;margin:15px 0;flex-wrap:wrap}\n.settings input[type=text]{min-width:180px;flex:1;padding:9px;border-radius:8px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}\n[data-panel].fold header{height:46px;background:var(--paper)}.fold header svg,.fold header:after,.fold nav span{display:none}\n.fold header div{display:flex;gap:8px;align-items:center}.fold nav button{border:1px solid transparent;border-radius:30px}\n.fold nav button[aria-pressed=true]{border-color:currentColor}\n@container(max-width:720px){[data-panel] nav span{display:none}[data-panel] nav button{border-radius:50%;border:1px solid transparent;padding:8px}[data-panel] nav button[aria-pressed=true]{border-color:currentColor}[data-panel] section{margin:8px;padding:12px}[data-panel].tall:not(.fold) header{height:118px;align-items:flex-start;padding:10px}[data-panel].tall header svg{top:auto;bottom:0}[data-panel] header b{max-width:36cqw}}\narticle[data-panel].shell{background:transparent}\n[data-panel].no-head header{display:none}\n[data-panel] section{box-shadow:0 4px 18px #172a4610;border:1px solid var(--line)}\n[data-panel] header{box-shadow:inset 0 -6px var(--ground)}\n[data-panel] header:after{background:linear-gradient(90deg,var(--paper),transparent 70%)}\n[data-panel] header svg{mask-image:linear-gradient(to right,transparent,#000 22%)}\n[data-panel] header i{font-style:normal}\n@media(max-height:500px){[data-panel] header{height:46px;background:var(--paper)}[data-panel] header svg,[data-panel] nav span{display:none}}\n";
const SCENE = "<svg viewBox=\"0 0 420 90\" preserveAspectRatio=\"xMaxYMid slice\" aria-hidden=\"true\"><defs>\n<linearGradient id=\"0-sky\" x2=\"0\" y2=\"1\"><stop stop-color=\"var(--zenith)\"/><stop offset=\"1\" stop-color=\"var(--dusk)\"/></linearGradient>\n<linearGradient id=\"0-glass\" x2=\".8\" y2=\"1\"><stop stop-color=\"var(--glaze)\"/><stop offset=\"1\" stop-color=\"var(--window)\"/></linearGradient>\n<radialGradient id=\"0-light\"><stop stop-color=\"#ffe4a3\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#ffc16b\" stop-opacity=\"0\"/></radialGradient>\n</defs><rect width=\"420\" height=\"90\" fill=\"url(#0-sky)\"/>\n<g class=\"day\"><circle cx=\"362\" cy=\"18\" r=\"13\" fill=\"#ffda87\"/><path d=\"M167 29q2-6 10-5 5-11 13-3 9-3 13 8zm207-12q4-6 9-5 7-11 14 0 9-1 12 5z\" fill=\"#fff\" opacity=\".8\"/><path d=\"M204 14q4-2 7 3 2-5 7-4m-28-3q3-1 5 2 2-4 5-3\" stroke=\"#587589\" fill=\"none\"/></g>\n<g class=\"moon\"><path d=\"M368 6a13 13 0 1 0 6 19Q357 24 368 6\" fill=\"#fff4cc\"/><path d=\"M169 22h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M199 9h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M234 6h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M369 9h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M402 23h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M386 17h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M333 7h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><circle cx=\"155\" cy=\"4\" r=\".7\" fill=\"#fff\"/><circle cx=\"166\" cy=\"23\" r=\".7\" fill=\"#fff\"/><circle cx=\"177\" cy=\"13\" r=\".7\" fill=\"#fff\"/><circle cx=\"188\" cy=\"32\" r=\".7\" fill=\"#fff\"/><circle cx=\"199\" cy=\"22\" r=\".7\" fill=\"#fff\"/><circle cx=\"210\" cy=\"12\" r=\".7\" fill=\"#fff\"/><circle cx=\"221\" cy=\"31\" r=\".7\" fill=\"#fff\"/><circle cx=\"232\" cy=\"21\" r=\".7\" fill=\"#fff\"/><circle cx=\"243\" cy=\"11\" r=\".7\" fill=\"#fff\"/><circle cx=\"254\" cy=\"30\" r=\".7\" fill=\"#fff\"/><circle cx=\"265\" cy=\"20\" r=\".7\" fill=\"#fff\"/><circle cx=\"276\" cy=\"10\" r=\".7\" fill=\"#fff\"/><circle cx=\"287\" cy=\"29\" r=\".7\" fill=\"#fff\"/><circle cx=\"298\" cy=\"19\" r=\".7\" fill=\"#fff\"/><circle cx=\"309\" cy=\"9\" r=\".7\" fill=\"#fff\"/><circle cx=\"320\" cy=\"28\" r=\".7\" fill=\"#fff\"/><circle cx=\"331\" cy=\"18\" r=\".7\" fill=\"#fff\"/><circle cx=\"342\" cy=\"8\" r=\".7\" fill=\"#fff\"/><circle cx=\"353\" cy=\"27\" r=\".7\" fill=\"#fff\"/><circle cx=\"364\" cy=\"17\" r=\".7\" fill=\"#fff\"/><circle cx=\"375\" cy=\"7\" r=\".7\" fill=\"#fff\"/><circle cx=\"386\" cy=\"26\" r=\".7\" fill=\"#fff\"/><circle cx=\"397\" cy=\"16\" r=\".7\" fill=\"#fff\"/><circle cx=\"408\" cy=\"6\" r=\".7\" fill=\"#fff\"/></g><path fill=\"var(--tower)\" d=\"M149 80V33h18V80Z\"/><path fill=\"var(--roof)\" d=\"M148 33l10-0 10 0v2h-20Z\"/><rect x=\"153\" y=\"38\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"160\" y=\"38\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"153\" y=\"46\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"160\" y=\"46\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"153\" y=\"54\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"160\" y=\"54\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><path fill=\"var(--tower)\" d=\"M168 80V50h18V80Z\"/><path fill=\"var(--roof)\" d=\"M167 50l10-0 10 0v2h-20Z\"/><rect x=\"172\" y=\"55\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"179\" y=\"55\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"172\" y=\"63\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"179\" y=\"63\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"172\" y=\"71\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"179\" y=\"71\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M187 80V43h18V80Z\"/><path fill=\"var(--roof)\" d=\"M186 43l10-0 10 0v2h-20Z\"/><rect x=\"191\" y=\"48\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"198\" y=\"48\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"191\" y=\"56\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"198\" y=\"56\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"191\" y=\"64\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"198\" y=\"64\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M206 80V36h18V80Z\"/><path fill=\"var(--roof)\" d=\"M205 36l10-0 10 0v2h-20Z\"/><rect x=\"210\" y=\"41\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"217\" y=\"41\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"210\" y=\"49\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"217\" y=\"49\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"210\" y=\"57\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"217\" y=\"57\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><path fill=\"var(--tower)\" d=\"M225 80V53h18V80Z\"/><path fill=\"var(--roof)\" d=\"M224 53l10-0 10 0v2h-20Z\"/><rect x=\"229\" y=\"58\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"236\" y=\"58\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"229\" y=\"66\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"236\" y=\"66\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"229\" y=\"74\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"236\" y=\"74\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M244 80V46h18V80Z\"/><path fill=\"var(--roof)\" d=\"M243 46l10-0 10 0v2h-20Z\"/><rect x=\"248\" y=\"51\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"255\" y=\"51\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"248\" y=\"59\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"255\" y=\"59\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"248\" y=\"67\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"255\" y=\"67\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M263 80V39h18V80Z\"/><path fill=\"var(--roof)\" d=\"M262 39l10-0 10 0v2h-20Z\"/><rect x=\"267\" y=\"44\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"274\" y=\"44\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"267\" y=\"52\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"274\" y=\"52\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"267\" y=\"60\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"274\" y=\"60\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><path fill=\"var(--tower)\" d=\"M282 80V56h18V80Z\"/><path fill=\"var(--roof)\" d=\"M281 56l10-0 10 0v2h-20Z\"/><rect x=\"286\" y=\"61\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"293\" y=\"61\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"286\" y=\"69\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"293\" y=\"69\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"286\" y=\"77\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"293\" y=\"77\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M301 80V49h18V80Z\"/><path fill=\"var(--roof)\" d=\"M300 49l10-0 10 0v2h-20Z\"/><rect x=\"305\" y=\"54\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"312\" y=\"54\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"305\" y=\"62\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"312\" y=\"62\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"305\" y=\"70\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"312\" y=\"70\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M320 80V42h18V80Z\"/><path fill=\"var(--roof)\" d=\"M319 42l10-0 10 0v2h-20Z\"/><rect x=\"324\" y=\"47\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"331\" y=\"47\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"324\" y=\"55\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"331\" y=\"55\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"324\" y=\"63\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"331\" y=\"63\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><path fill=\"var(--tower)\" d=\"M339 80V35h18V80Z\"/><path fill=\"var(--roof)\" d=\"M338 35l10-0 10 0v2h-20Z\"/><rect x=\"343\" y=\"40\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"350\" y=\"40\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"343\" y=\"48\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"350\" y=\"48\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"343\" y=\"56\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"350\" y=\"56\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M358 80V52h18V80Z\"/><path fill=\"var(--roof)\" d=\"M357 52l10-0 10 0v2h-20Z\"/><rect x=\"362\" y=\"57\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"369\" y=\"57\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"362\" y=\"65\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"369\" y=\"65\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"362\" y=\"73\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"369\" y=\"73\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M377 80V45h18V80Z\"/><path fill=\"var(--roof)\" d=\"M376 45l10-0 10 0v2h-20Z\"/><rect x=\"381\" y=\"50\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"388\" y=\"50\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"381\" y=\"58\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"388\" y=\"58\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"381\" y=\"66\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"388\" y=\"66\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><path fill=\"var(--tower)\" d=\"M396 80V38h18V80Z\"/><path fill=\"var(--roof)\" d=\"M395 38l10-0 10 0v2h-20Z\"/><rect x=\"400\" y=\"43\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"407\" y=\"43\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"400\" y=\"51\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"407\" y=\"51\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"400\" y=\"59\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"407\" y=\"59\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M415 80V55h18V80Z\"/><path fill=\"var(--roof)\" d=\"M414 55l10-0 10 0v2h-20Z\"/><rect x=\"419\" y=\"60\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"426\" y=\"60\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"419\" y=\"68\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"426\" y=\"68\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"419\" y=\"76\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"426\" y=\"76\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--desk)\" d=\"M120 73h300v12H120Z\"/><path stroke=\"#875736\" opacity=\".4\" d=\"M176 76h228m-184 5h200\"/>\n<ellipse cx=\"290\" cy=\"80\" rx=\"98\" ry=\"4\" fill=\"#131e44\" opacity=\".18\"/>\n<path stroke=\"#314566\" stroke-width=\"3.7\" fill=\"none\" d=\"M185 77l-13-32 19-17 10 4\"/><path fill=\"#455976\" d=\"M174 78q10-10 20 0Z\"/>\n<circle cx=\"172\" cy=\"45\" r=\"3\" fill=\"#f4b65d\" stroke=\"#374568\"/>\n<path d=\"M193 40q2-18 17-11l7 6-20 11z\" fill=\"#e4a048\" stroke=\"#804f36\" stroke-width=\"1.5\"/><path class=\"moon\" fill=\"#ffe698\" opacity=\".27\" d=\"M197 45l20-10 13 39h-47Z\"/><path d=\"M197 45l20-10\" stroke=\"#ffedb9\" stroke-width=\"2.6\"/><g stroke=\"#293858\" stroke-width=\"2\" stroke-linejoin=\"round\">\n<path fill=\"#536695\" d=\"M270 65h21v11l10 4h-42l11-4z\"/>\n<rect x=\"219\" y=\"12\" width=\"124\" height=\"57\" rx=\"6\" fill=\"#344667\"/>\n<rect x=\"224\" y=\"17\" width=\"114\" height=\"46\" rx=\"3\" fill=\"var(--screen)\" stroke=\"none\"/>\n<path d=\"M242 25h22m-22 5h13\" stroke=\"#8999bb\" stroke-linecap=\"round\"/>\n<path d=\"M233 55l16-9 12 3 16-14 13 4 14-13\" stroke=\"#22ad9e\" stroke-width=\"3\" fill=\"none\"/>\n<path d=\"M233 56l16-9 12 3 16-14 13 4 14-13v31h-71\" fill=\"#32baac\" opacity=\".18\" stroke=\"none\"/>\n<path d=\"M310 54V43m7 11V31m7 23V39\" stroke=\"#9676ec\" stroke-width=\"5\"/>\n<circle cx=\"304\" cy=\"26\" r=\"3\" fill=\"#fff\" stroke=\"#15a790\"/>\n<rect x=\"326\" y=\"34\" width=\"28\" height=\"46\" rx=\"5\" fill=\"#6578ac\"/>\n<rect x=\"329\" y=\"38\" width=\"22\" height=\"36\" rx=\"2\" fill=\"var(--screen)\" stroke=\"none\"/>\n<circle cx=\"340\" cy=\"51\" r=\"7\" stroke=\"#7968ce\" fill=\"none\" stroke-width=\"4\"/><path d=\"M333 51q0-7 7-7\" fill=\"none\" stroke=\"#42cabd\" stroke-width=\"4\"/>\n<path d=\"M333 65h14m-14 4h10\" stroke=\"#9eacd1\"/>\n<path d=\"M376 66q-24-21-19-24 13-1 19 24-3-40 5-35 7 4-5 35 14-30 20-20 1 11-20 20\" fill=\"#3db59c\" stroke=\"#257f7b\"/>\n<path fill=\"#ed986f\" d=\"M365 63h22l-3 17h-16Z\"/>\n<path d=\"M196 61h16v18h-16zM212 65q11-2 7 7l-7 2\" fill=\"#ffc360\"/><path d=\"M199 55q6-3 1-7m6 7q6-3 1-7\" stroke=\"var(--cloud)\" fill=\"none\"/>\n</g><path d=\"M233 35h73\" stroke=\"#7392c5\" opacity=\".25\" stroke-dasharray=\"2 2\"/><path d=\"M233 42h73\" stroke=\"#7392c5\" opacity=\".25\" stroke-dasharray=\"2 2\"/><path d=\"M233 49h73\" stroke=\"#7392c5\" opacity=\".25\" stroke-dasharray=\"2 2\"/><path d=\"M233 56h73\" stroke=\"#7392c5\" opacity=\".25\" stroke-dasharray=\"2 2\"/><circle cx=\"249\" cy=\"46\" r=\"2\" fill=\"#f7fffe\" stroke=\"#119780\" stroke-width=\"1.3\"/><circle cx=\"261\" cy=\"49\" r=\"2\" fill=\"#f7fffe\" stroke=\"#119780\" stroke-width=\"1.3\"/><circle cx=\"277\" cy=\"35\" r=\"2\" fill=\"#f7fffe\" stroke=\"#119780\" stroke-width=\"1.3\"/><circle cx=\"290\" cy=\"39\" r=\"2\" fill=\"#f7fffe\" stroke=\"#119780\" stroke-width=\"1.3\"/>\n<circle cx=\"235\" cy=\"27\" r=\"4\" fill=\"#7364d7\"/><path d=\"M233 28l2-2 1 1 1-2\" stroke=\"white\" fill=\"none\"/>\n<path stroke=\"#b2c5e1\" stroke-width=\"1.4\" d=\"M267 66h26\"/><circle cx=\"317\" cy=\"66\" r=\"1.3\" fill=\"#58e8c1\"/>\n<path fill=\"#334667\" stroke=\"#1b3350\" d=\"M244 75h65l6 7h-78Z\"/><path d=\"M246 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M244 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M252 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M250 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M258 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M256 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M264 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M262 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M270 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M268 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M276 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M274 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M282 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M280 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M288 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M286 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M294 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M292 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M300 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M298 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M306 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M304 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/>\n<path d=\"M315 78q4-9 10 0v3h-10z\" fill=\"#e4e6f4\" stroke=\"#4d5a77\"/><path d=\"M320 75v3\" stroke=\"#616c8a\"/>\n<path stroke=\"#216566\" d=\"M376 63l-12-16m13 14 4-24m-2 26 12-14\"/>\n<path stroke=\"#f9c594\" stroke-width=\"2\" d=\"M365 66h21m-19 4h17\"/>\n<path fill=\"#283957\" d=\"M334 39h11v2h-11z\"/><path stroke=\"#d48836\" stroke-width=\"2\" d=\"M197 68h14\"/>\n<path d=\"M0 84h420v6H0z\" fill=\"var(--ground)\"/><path stroke=\"#c69373\" d=\"M0 84h420\"/></svg>\n";
const HEAT = "<svg viewBox=\"0 0 420 90\" preserveAspectRatio=\"xMaxYMid slice\" aria-hidden=\"true\"><defs>\n<linearGradient id=\"1-sky\" x2=\"0\" y2=\"1\"><stop stop-color=\"var(--zenith)\"/><stop offset=\"1\" stop-color=\"var(--dusk)\"/></linearGradient>\n<linearGradient id=\"1-glass\" x2=\".8\" y2=\"1\"><stop stop-color=\"var(--glaze)\"/><stop offset=\"1\" stop-color=\"var(--window)\"/></linearGradient>\n<radialGradient id=\"1-light\"><stop stop-color=\"#ffe4a3\" stop-opacity=\".85\"/><stop offset=\"1\" stop-color=\"#ffc16b\" stop-opacity=\"0\"/></radialGradient>\n</defs><rect width=\"420\" height=\"90\" fill=\"url(#1-sky)\"/>\n<g class=\"day\"><circle cx=\"362\" cy=\"18\" r=\"13\" fill=\"#ffda87\"/><path d=\"M167 29q2-6 10-5 5-11 13-3 9-3 13 8zm207-12q4-6 9-5 7-11 14 0 9-1 12 5z\" fill=\"#fff\" opacity=\".8\"/><path d=\"M204 14q4-2 7 3 2-5 7-4m-28-3q3-1 5 2 2-4 5-3\" stroke=\"#587589\" fill=\"none\"/></g>\n<g class=\"moon\"><path d=\"M368 6a13 13 0 1 0 6 19Q357 24 368 6\" fill=\"#fff4cc\"/><path d=\"M169 22h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M199 9h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M234 6h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M369 9h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M402 23h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M386 17h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><path d=\"M333 7h4m-2-2v4\" stroke=\"#fff9cd\" stroke-width=\".9\"/><circle cx=\"155\" cy=\"4\" r=\".7\" fill=\"#fff\"/><circle cx=\"166\" cy=\"23\" r=\".7\" fill=\"#fff\"/><circle cx=\"177\" cy=\"13\" r=\".7\" fill=\"#fff\"/><circle cx=\"188\" cy=\"32\" r=\".7\" fill=\"#fff\"/><circle cx=\"199\" cy=\"22\" r=\".7\" fill=\"#fff\"/><circle cx=\"210\" cy=\"12\" r=\".7\" fill=\"#fff\"/><circle cx=\"221\" cy=\"31\" r=\".7\" fill=\"#fff\"/><circle cx=\"232\" cy=\"21\" r=\".7\" fill=\"#fff\"/><circle cx=\"243\" cy=\"11\" r=\".7\" fill=\"#fff\"/><circle cx=\"254\" cy=\"30\" r=\".7\" fill=\"#fff\"/><circle cx=\"265\" cy=\"20\" r=\".7\" fill=\"#fff\"/><circle cx=\"276\" cy=\"10\" r=\".7\" fill=\"#fff\"/><circle cx=\"287\" cy=\"29\" r=\".7\" fill=\"#fff\"/><circle cx=\"298\" cy=\"19\" r=\".7\" fill=\"#fff\"/><circle cx=\"309\" cy=\"9\" r=\".7\" fill=\"#fff\"/><circle cx=\"320\" cy=\"28\" r=\".7\" fill=\"#fff\"/><circle cx=\"331\" cy=\"18\" r=\".7\" fill=\"#fff\"/><circle cx=\"342\" cy=\"8\" r=\".7\" fill=\"#fff\"/><circle cx=\"353\" cy=\"27\" r=\".7\" fill=\"#fff\"/><circle cx=\"364\" cy=\"17\" r=\".7\" fill=\"#fff\"/><circle cx=\"375\" cy=\"7\" r=\".7\" fill=\"#fff\"/><circle cx=\"386\" cy=\"26\" r=\".7\" fill=\"#fff\"/><circle cx=\"397\" cy=\"16\" r=\".7\" fill=\"#fff\"/><circle cx=\"408\" cy=\"6\" r=\".7\" fill=\"#fff\"/></g><path fill=\"var(--tower)\" d=\"M149 80V33h18V80Z\"/><path fill=\"var(--roof)\" d=\"M148 33l10-0 10 0v2h-20Z\"/><rect x=\"153\" y=\"38\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"160\" y=\"38\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"153\" y=\"46\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"160\" y=\"46\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"153\" y=\"54\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"160\" y=\"54\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><path fill=\"var(--tower)\" d=\"M168 80V50h18V80Z\"/><path fill=\"var(--roof)\" d=\"M167 50l10-0 10 0v2h-20Z\"/><rect x=\"172\" y=\"55\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"179\" y=\"55\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"172\" y=\"63\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"179\" y=\"63\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"172\" y=\"71\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"179\" y=\"71\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M187 80V43h18V80Z\"/><path fill=\"var(--roof)\" d=\"M186 43l10-0 10 0v2h-20Z\"/><rect x=\"191\" y=\"48\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"198\" y=\"48\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"191\" y=\"56\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"198\" y=\"56\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"191\" y=\"64\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"198\" y=\"64\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M206 80V36h18V80Z\"/><path fill=\"var(--roof)\" d=\"M205 36l10-0 10 0v2h-20Z\"/><rect x=\"210\" y=\"41\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"217\" y=\"41\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"210\" y=\"49\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"217\" y=\"49\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"210\" y=\"57\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"217\" y=\"57\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><path fill=\"var(--tower)\" d=\"M225 80V53h18V80Z\"/><path fill=\"var(--roof)\" d=\"M224 53l10-0 10 0v2h-20Z\"/><rect x=\"229\" y=\"58\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"236\" y=\"58\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"229\" y=\"66\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"236\" y=\"66\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"229\" y=\"74\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"236\" y=\"74\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M244 80V46h18V80Z\"/><path fill=\"var(--roof)\" d=\"M243 46l10-0 10 0v2h-20Z\"/><rect x=\"248\" y=\"51\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"255\" y=\"51\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"248\" y=\"59\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"255\" y=\"59\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"248\" y=\"67\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"255\" y=\"67\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M263 80V39h18V80Z\"/><path fill=\"var(--roof)\" d=\"M262 39l10-0 10 0v2h-20Z\"/><rect x=\"267\" y=\"44\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"274\" y=\"44\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"267\" y=\"52\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"274\" y=\"52\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"267\" y=\"60\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"274\" y=\"60\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><path fill=\"var(--tower)\" d=\"M282 80V56h18V80Z\"/><path fill=\"var(--roof)\" d=\"M281 56l10-0 10 0v2h-20Z\"/><rect x=\"286\" y=\"61\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"293\" y=\"61\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"286\" y=\"69\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"293\" y=\"69\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"286\" y=\"77\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"293\" y=\"77\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M301 80V49h18V80Z\"/><path fill=\"var(--roof)\" d=\"M300 49l10-0 10 0v2h-20Z\"/><rect x=\"305\" y=\"54\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"312\" y=\"54\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"305\" y=\"62\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"312\" y=\"62\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"305\" y=\"70\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"312\" y=\"70\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M320 80V42h18V80Z\"/><path fill=\"var(--roof)\" d=\"M319 42l10-0 10 0v2h-20Z\"/><rect x=\"324\" y=\"47\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"331\" y=\"47\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"324\" y=\"55\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"331\" y=\"55\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"324\" y=\"63\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"331\" y=\"63\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><path fill=\"var(--tower)\" d=\"M339 80V35h18V80Z\"/><path fill=\"var(--roof)\" d=\"M338 35l10-0 10 0v2h-20Z\"/><rect x=\"343\" y=\"40\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"350\" y=\"40\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"343\" y=\"48\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"350\" y=\"48\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"343\" y=\"56\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"350\" y=\"56\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M358 80V52h18V80Z\"/><path fill=\"var(--roof)\" d=\"M357 52l10-0 10 0v2h-20Z\"/><rect x=\"362\" y=\"57\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"369\" y=\"57\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"362\" y=\"65\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"369\" y=\"65\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"362\" y=\"73\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"369\" y=\"73\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M377 80V45h18V80Z\"/><path fill=\"var(--roof)\" d=\"M376 45l10-0 10 0v2h-20Z\"/><rect x=\"381\" y=\"50\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"388\" y=\"50\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"381\" y=\"58\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"388\" y=\"58\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"381\" y=\"66\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"388\" y=\"66\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><path fill=\"var(--tower)\" d=\"M396 80V38h18V80Z\"/><path fill=\"var(--roof)\" d=\"M395 38l10-0 10 0v2h-20Z\"/><rect x=\"400\" y=\"43\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"407\" y=\"43\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"400\" y=\"51\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"407\" y=\"51\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"400\" y=\"59\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"407\" y=\"59\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--tower)\" d=\"M415 80V55h18V80Z\"/><path fill=\"var(--roof)\" d=\"M414 55l10-0 10 0v2h-20Z\"/><rect x=\"419\" y=\"60\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"426\" y=\"60\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"419\" y=\"68\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.22\"/><rect x=\"426\" y=\"68\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"419\" y=\"76\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><rect x=\"426\" y=\"76\" width=\"3\" height=\"4\" fill=\"var(--lit)\" opacity=\"0.85\"/><path fill=\"var(--desk)\" d=\"M120 73h300v12H120Z\"/><path stroke=\"#875736\" opacity=\".4\" d=\"M176 76h228m-184 5h200\"/>\n<ellipse cx=\"290\" cy=\"80\" rx=\"98\" ry=\"4\" fill=\"#131e44\" opacity=\".18\"/>\n<path stroke=\"#314566\" stroke-width=\"3.7\" fill=\"none\" d=\"M185 77l-13-32 19-17 10 4\"/><path fill=\"#455976\" d=\"M174 78q10-10 20 0Z\"/>\n<circle cx=\"172\" cy=\"45\" r=\"3\" fill=\"#f4b65d\" stroke=\"#374568\"/>\n<path d=\"M193 40q2-18 17-11l7 6-20 11z\" fill=\"#e4a048\" stroke=\"#804f36\" stroke-width=\"1.5\"/><path class=\"moon\" fill=\"#ffe698\" opacity=\".27\" d=\"M197 45l20-10 13 39h-47Z\"/><path d=\"M197 45l20-10\" stroke=\"#ffedb9\" stroke-width=\"2.6\"/><g stroke=\"#293858\" stroke-width=\"2\" stroke-linejoin=\"round\">\n<path fill=\"#536695\" d=\"M270 65h21v11l10 4h-42l11-4z\"/>\n<rect x=\"219\" y=\"12\" width=\"124\" height=\"57\" rx=\"6\" fill=\"#344667\"/>\n<rect x=\"224\" y=\"17\" width=\"114\" height=\"46\" rx=\"3\" fill=\"var(--screen)\" stroke=\"none\"/>\n<path d=\"M242 25h22m-22 5h13\" stroke=\"#8999bb\" stroke-linecap=\"round\"/>\n<rect x=\"326\" y=\"34\" width=\"28\" height=\"46\" rx=\"5\" fill=\"#6578ac\"/>\n<rect x=\"329\" y=\"38\" width=\"22\" height=\"36\" rx=\"2\" fill=\"var(--screen)\" stroke=\"none\"/>\n<circle cx=\"340\" cy=\"51\" r=\"7\" stroke=\"#7968ce\" fill=\"none\" stroke-width=\"4\"/><path d=\"M333 51q0-7 7-7\" fill=\"none\" stroke=\"#42cabd\" stroke-width=\"4\"/>\n<path d=\"M333 65h14m-14 4h10\" stroke=\"#9eacd1\"/>\n<path d=\"M376 66q-24-21-19-24 13-1 19 24-3-40 5-35 7 4-5 35 14-30 20-20 1 11-20 20\" fill=\"#3db59c\" stroke=\"#257f7b\"/>\n<path fill=\"#ed986f\" d=\"M365 63h22l-3 17h-16Z\"/>\n<path d=\"M196 61h16v18h-16zM212 65q11-2 7 7l-7 2\" fill=\"#ffc360\"/><path d=\"M199 55q6-3 1-7m6 7q6-3 1-7\" stroke=\"var(--cloud)\" fill=\"none\"/>\n</g><rect x=\"233\" y=\"34\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.2\"/><rect x=\"240\" y=\"34\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.6545454545454545\"/><rect x=\"247\" y=\"34\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.2909090909090909\"/><rect x=\"254\" y=\"34\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.7454545454545454\"/><rect x=\"261\" y=\"34\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.38181818181818183\"/><rect x=\"268\" y=\"34\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.8363636363636364\"/><rect x=\"275\" y=\"34\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.4727272727272727\"/><rect x=\"282\" y=\"34\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.9272727272727272\"/><rect x=\"289\" y=\"34\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.5636363636363637\"/><rect x=\"296\" y=\"34\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.2\"/><rect x=\"303\" y=\"34\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.6545454545454545\"/><rect x=\"310\" y=\"34\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.2909090909090909\"/><rect x=\"317\" y=\"34\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.7454545454545454\"/><rect x=\"233\" y=\"39\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.4727272727272727\"/><rect x=\"240\" y=\"39\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.9272727272727272\"/><rect x=\"247\" y=\"39\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.5636363636363637\"/><rect x=\"254\" y=\"39\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.2\"/><rect x=\"261\" y=\"39\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.6545454545454545\"/><rect x=\"268\" y=\"39\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.2909090909090909\"/><rect x=\"275\" y=\"39\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.7454545454545454\"/><rect x=\"282\" y=\"39\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.38181818181818183\"/><rect x=\"289\" y=\"39\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.8363636363636364\"/><rect x=\"296\" y=\"39\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.4727272727272727\"/><rect x=\"303\" y=\"39\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.9272727272727272\"/><rect x=\"310\" y=\"39\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.5636363636363637\"/><rect x=\"317\" y=\"39\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.2\"/><rect x=\"233\" y=\"44\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.7454545454545454\"/><rect x=\"240\" y=\"44\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.38181818181818183\"/><rect x=\"247\" y=\"44\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.8363636363636364\"/><rect x=\"254\" y=\"44\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.4727272727272727\"/><rect x=\"261\" y=\"44\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.9272727272727272\"/><rect x=\"268\" y=\"44\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.5636363636363637\"/><rect x=\"275\" y=\"44\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.2\"/><rect x=\"282\" y=\"44\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.6545454545454545\"/><rect x=\"289\" y=\"44\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.2909090909090909\"/><rect x=\"296\" y=\"44\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.7454545454545454\"/><rect x=\"303\" y=\"44\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.38181818181818183\"/><rect x=\"310\" y=\"44\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.8363636363636364\"/><rect x=\"317\" y=\"44\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.4727272727272727\"/><rect x=\"233\" y=\"49\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.2\"/><rect x=\"240\" y=\"49\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.6545454545454545\"/><rect x=\"247\" y=\"49\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.2909090909090909\"/><rect x=\"254\" y=\"49\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.7454545454545454\"/><rect x=\"261\" y=\"49\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.38181818181818183\"/><rect x=\"268\" y=\"49\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.8363636363636364\"/><rect x=\"275\" y=\"49\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.4727272727272727\"/><rect x=\"282\" y=\"49\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.9272727272727272\"/><rect x=\"289\" y=\"49\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.5636363636363637\"/><rect x=\"296\" y=\"49\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.2\"/><rect x=\"303\" y=\"49\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.6545454545454545\"/><rect x=\"310\" y=\"49\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.2909090909090909\"/><rect x=\"317\" y=\"49\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#309cab\" opacity=\"0.7454545454545454\"/><rect x=\"233\" y=\"54\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.4727272727272727\"/><rect x=\"240\" y=\"54\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.9272727272727272\"/><rect x=\"247\" y=\"54\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.5636363636363637\"/><rect x=\"254\" y=\"54\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.2\"/><rect x=\"261\" y=\"54\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.6545454545454545\"/><rect x=\"268\" y=\"54\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.2909090909090909\"/><rect x=\"275\" y=\"54\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.7454545454545454\"/><rect x=\"282\" y=\"54\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.38181818181818183\"/><rect x=\"289\" y=\"54\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.8363636363636364\"/><rect x=\"296\" y=\"54\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.4727272727272727\"/><rect x=\"303\" y=\"54\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.9272727272727272\"/><rect x=\"310\" y=\"54\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.5636363636363637\"/><rect x=\"317\" y=\"54\" width=\"5.6\" height=\"3.7\" rx=\".8\" fill=\"#7969e7\" opacity=\"0.2\"/>\n<circle cx=\"235\" cy=\"27\" r=\"4\" fill=\"#7364d7\"/><path d=\"M233 28l2-2 1 1 1-2\" stroke=\"white\" fill=\"none\"/>\n<path stroke=\"#b2c5e1\" stroke-width=\"1.4\" d=\"M267 66h26\"/><circle cx=\"317\" cy=\"66\" r=\"1.3\" fill=\"#58e8c1\"/>\n<path fill=\"#334667\" stroke=\"#1b3350\" d=\"M244 75h65l6 7h-78Z\"/><path d=\"M246 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M244 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M252 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M250 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M258 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M256 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M264 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M262 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M270 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M268 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M276 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M274 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M282 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M280 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M288 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M286 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M294 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M292 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M300 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M298 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M306 77.0h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/><path d=\"M304 79.7h4.5\" stroke=\"#afbbda\" stroke-width=\"1.5\"/>\n<path d=\"M315 78q4-9 10 0v3h-10z\" fill=\"#e4e6f4\" stroke=\"#4d5a77\"/><path d=\"M320 75v3\" stroke=\"#616c8a\"/>\n<path stroke=\"#216566\" d=\"M376 63l-12-16m13 14 4-24m-2 26 12-14\"/>\n<path stroke=\"#f9c594\" stroke-width=\"2\" d=\"M365 66h21m-19 4h17\"/>\n<path fill=\"#283957\" d=\"M334 39h11v2h-11z\"/><path stroke=\"#d48836\" stroke-width=\"2\" d=\"M197 68h14\"/>\n<path d=\"M0 84h420v6H0z\" fill=\"var(--ground)\"/><path stroke=\"#c69373\" d=\"M0 84h420\"/></svg>\n";
const EN = {
  "ed_title": "Title",
  "ed_illustration": "Show illustration",
  "ed_illustration_theme": "Illustration theme",
  "ed_zoom": "Detail button",
  "theme_auto": "Automatic (follows the theme)",
  "theme_day": "Day",
  "theme_night": "Night",
  "zoom_in": "Show the full card",
  "zoom_out": "Back to the compact view",
  "ed_entity": "Entity",
  "overview": "Overview",
  "dashboards": "Dashboards",
  "controls": "Interactions",
  "activity": "Activity",
  "settings": "Settings",
  "views": "Views",
  "active": "Collection enabled",
  "paused": "Paused",
  "local": "Local",
  "period": "Period",
  "days": "days",
  "retention": "Retention",
  "tall": "Tall mobile header",
  "save": "Save",
  "clear": "Clear counters",
  "admin": "Administrators only",
  "empty": "No data",
  "error": "Check settings or connection",
  "notice": "Off by default. Enter comma-separated dashboard paths. Only hourly counters are retained on this instance.",
  "hide": "Hide top bar"
};
// ── Card picker: light previews ──────────────────────────────────────────────
// Home Assistant's card picker builds a live preview of every card registered with `preview: true`, all at once and
// with no lazy loading. A preview here is drawn only once it scrolls into view: the picker calls getStubConfig() right
// before it creates the preview, which marks the next instance of that card; once connected under <hui-card-picker>,
// that instance holds Home Assistant's state (no render, no history, no animation) until it is visible. Anywhere else
// (a dashboard, the card editor) the card behaves as before. Editors and other elements are defined unchanged.
function pickerDefine(tag, Card, options) {
  const isCard = !tag.endsWith("-editor") && (typeof Card.getStubConfig === "function" || typeof Card.getConfigElement === "function");
  if (!isCard || typeof IntersectionObserver !== "function") return customElements.define(tag, Card, options);
  let marks = [];
  const lazy = class extends Card {
    static getStubConfig(...args) {
      marks.push(Date.now());
      return Card.getStubConfig ? Card.getStubConfig(...args) : {};
    }

    constructor() {
      super();
      const now = Date.now();
      marks = marks.filter((t) => now - t < 5000);
      if (marks.length) {
        marks.shift();
        this._plHold = true;
      }
    }

    set hass(hass) {
      if (this._plHold) this._plHass = hass;
      else super.hass = hass;
    }

    get hass() {
      return this._plHold ? this._plHass : super.hass;
    }

    connectedCallback() {
      if (!this._plHold) return super.connectedCallback?.();
      if (this.getRootNode()?.host?.localName !== "hui-card-picker") return this._plRelease();
      if (this._plIo) return;
      // A custom element is inline until its styles arrive: a block of a card's height keeps the cells apart, so
      // that only the previews actually on screen intersect.
      this.style.display = "block";
      this.style.minHeight = "120px";
      this._plIo = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && this._plRelease(), {
        rootMargin: "200px",
      });
      this._plIo.observe(this);
    }

    disconnectedCallback() {
      if (this._plHold) return;
      super.disconnectedCallback?.();
    }

    _plRelease() {
      this._plIo?.disconnect();
      this._plIo = null;
      this._plHold = false;
      this.style.display = "";
      this.style.minHeight = "";
      if (this._plHass !== undefined) super.hass = this._plHass;
      this._plHass = undefined;
      if (this.isConnected) super.connectedCallback?.();
    }
  };
  return customElements.define(tag, lazy, options);
}

const DEFAULTS={illustration:true,illustration_theme:"auto",zoom:true};
const esc=v=>String(v??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const bundles=new Map([["en",EN]]);
const loading=new Map();
function words(hass,owner){
 const lang=(hass?.language||"en").split("-")[0];
 const key=hass?.language==="sr-Latn"?"sr-Latn":lang;
 if(bundles.has(key))return bundles.get(key);
 if(!/^(bg|cs|da|de|el|es|fr|hu|it|lv|nl|pl|pt|ro|ru|sk|sl|sr|sr-Latn|sv|uk)$/.test(key))return EN;
 if(!loading.has(key))loading.set(key,fetch(`/dashboard_analytics/${key}.json?v=${VERSION}`).then(r=>r.ok?r.json():EN).catch(()=>EN).then(t=>bundles.set(key,t)));
 if(owner.pending!==key){
   owner.pending=key;
   loading.get(key).then(()=>{owner.pending=null;owner.render()});
 }
 return EN;
}
function header(cfg,t,title,subtitle,dark,mini,expanded,scene=SCENE){
 const plain=cfg.illustration===false||(mini&&!expanded);
 const button=mini&&cfg.zoom!==false?`<button class="expand" aria-expanded="${expanded}" aria-label="${esc(expanded?t.zoom_out:t.zoom_in)}">${expanded?"−":"＋"}</button>`:"";
 return `<header class="${plain?'plain':''}">${plain?'':scene}<i>▥</i><div><b title="${esc(title)}">${esc(title)}</b><small>${esc(subtitle)}</small></div>${button}</header>`;
}
class Shell extends HTMLElement{
 constructor(){
  super();
  this.attachShadow({mode:'open'}).innerHTML=`<style>${CSS}</style><ha-card><article></article></ha-card>`;
  this.el=this.shadowRoot.querySelector('article');
  this.expanded=false;
  this.el.addEventListener("click",ev=>{
   if(ev.target.closest(".expand")){
    this.expanded=!this.expanded;
    this.render();
    this.el.querySelector('.expand')?.focus({preventScroll:true});
   }
  });
 }
 static getConfigElement(){
  const editor=document.createElement("dashboard-analytics-card-editor");editor.mini=this===Mini;return editor;
 }
 setConfig(config){
  this.cfg={...DEFAULTS,...config};
  this.render();
 }
 set hass(h){this.h=h;this.render()}
 get hass(){return this.h}
 getCardSize(){return this.mini&&!this.expanded?1:5}
 get dark(){return this.cfg.illustration_theme==='night'||(this.cfg.illustration_theme!=='day'&&this.h.themes?.darkMode)}
 fill(html){
  const cls=this.dark?'shell dark':'shell';
  if(this.el.className!==cls)this.el.className=cls;
  if(this.last===html)return;
  this.last=html;
  const scroll=this.el.scrollTop, offset=this.el.querySelector("section")?.scrollTop||0;
  const opened=new Set([...this.el.querySelectorAll("details[open]")].map(d=>d.dataset.key));
  this.el.innerHTML=html;
  for(const d of this.el.querySelectorAll("details"))if(opened.has(d.dataset.key))d.open=true;
  this.el.scrollTop=scroll;if(offset&&this.el.querySelector("section"))this.el.querySelector("section").scrollTop=offset;
 }
}
function register(Full,Small){
 for(const [key,cls] of [['dashboard-analytics-card-editor',Editor],['dashboard-analytics-card',Full],['dashboard-analytics-mini-card',Small]]){
  if(customElements.get(key))continue;
  pickerDefine(key,cls);
  if(cls!==Editor)(window.customCards??=[]).push({type:key,name:cls===Small?'Dashboard Analytics Mini':'Dashboard Analytics',preview:true,version:VERSION,documentationURL:'https://github.com/juju35/ha-dashboard-analytics'});
 }
}

class Editor extends HTMLElement {
  render(){this._draw()}
  set hass(h) {
    this._hass = h;
    this._draw();
  }

  setConfig(config) {
    this._config = config;
    this._draw();
  }

  _draw() {
    if (!this._hass || !this._config) return;
    const t = words(this._hass,this);
    if (!this.form) {
      this.form = document.createElement("ha-form");
      this.append(this.form);
      this.form.addEventListener("value-changed", (e) => {
        e.stopPropagation();
        this._changed(e.detail.value);
      });
    }
    this.form.computeLabel = (field) => t[`ed_${field.name}`] || field.name;
    this.form.schema = [
      { name: "title", selector: { text: {} } },
      { name: "illustration", selector: { boolean: {} } },
      { name: "illustration_theme", selector: { select: { options: ["auto", "day", "night"].map((value) => ({ value, label: t[`theme_${value}`] })) } } },
      ...(this.mini ? [{ name: "zoom", selector: { boolean: {} } }] : []),
    ];
    this.form.hass = this._hass;
    this.form.data = { ...DEFAULTS, ...this._config };
  }

  // Only what differs from the defaults is written in the card's YAML.
  _changed(value) {
    const config = { ...this._config, ...value };
    for (const [key, v] of Object.entries(config)) {
      if (!(key in this._config) && (v === "" || v == null || v === DEFAULTS[key])) delete config[key];
    }
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
}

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
  const nav=this.panelMode?this.navigation(t):'';
  const content=this.tab===4?'':`<div class="flex"><b>${esc(t.local)}</b>${period}</div>`;
  this.fill(`<div class="sticky">${head}${nav}</div>`+(brief?'':`<section>${content}${this.body(d,t)}</section>`));
 }
}
class Mini extends AnalyticsCard{mini=true}
register(AnalyticsCard,Mini);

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

})();
