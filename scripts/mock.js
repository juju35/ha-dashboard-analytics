window.demo=(dark)=>({
 user:{is_admin:true,id:'demo'},language:"fr",themes:{darkMode:dark},states:{},
 async callWS(){
  return {enabled:true,period:7,days:30,dashboards:['lovelace','dashboard-maison'],visits:399,actions:183,
    start:'2027-01-04',series:[42,58,39,66,85,62,47],views:[['Maison · Accueil',182],['Maison · Énergie',133],['Maison · Sécurité',84]],
    controls:[['Maison · Éclairage du salon',68],['Maison · Stores du séjour',51],['Maison · Scène Bonne nuit',39],['Maison · Chauffage',25]],
    ranking:[['Maison',399]],heat:Array.from({length:84},(_,i)=>(i%12<3?0:Math.round((1+Math.sin(i*17))*((i%12===9)?7:2))))};
 }
});
window.check=()=>{if(!window.card.shadowRoot.querySelector('header'))throw Error("Missing header")};
