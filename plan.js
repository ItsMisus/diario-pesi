/* La scheda: {days:[{id,name,wd:[1..6,0],ex:[{id,name,s,r,rest}]}]}. Gli id collegano ogni esercizio ai pesi: non cambiano mai. */
const REASONS=["Stanchezza","Poco tempo","Studio","Lavoro","Poca voglia"];
const WEEKDAYS=[[1,"L","lunedì"],[2,"M","martedì"],[3,"M","mercoledì"],[4,"G","giovedì"],[5,"V","venerdì"],[6,"S","sabato"],[0,"D","domenica"]];
const SUGGEST=["Panca piana","Panca piana con manubri","Panca inclinata","Panca inclinata con manubri","Chest press","Croci ai cavi","Croci con manubri","Dip","Piegamenti","Lat machine","Trazioni","Pulley basso","Rematore con bilanciere","Rematore con manubrio","Pullover","Face pull","Shoulder press","Shoulder press con manubri","Military press","Alzate laterali","Alzate frontali","Alzate posteriori","Scrollate","Curl con bilanciere","Curl con manubri","Curl a martello","Curl barra EZ","Curl inverso","Curl polsi","Pushdown ai cavi","French press","Skullcrusher","Estensioni sopra la testa","Squat","V-Squat","Hack squat","Leg press","Leg extension","Leg curl sdraiato","Leg curl seduto","Affondi","Affondi bulgari","Stacco da terra","Stacco rumeno","Hip thrust","Adductor machine","Abductor machine","Calf in piedi","Calf seduto","Crunch","Crunch ai cavi","Plank","Sollevamento gambe","Russian twist"];
const T=(id,name,wd,rows)=>({id,name,wd,ex:rows.map(([id,name,s,r,rest])=>({id,name,s,r,rest}))});
const TEMPLATE=()=>({days:[
  T("d0","Upper",[1],[["r0","Panca piana con manubri","4","8-10",120],["r1","Lat machine (presa larga, barra al petto)","4","8-12",120],["r2","Shoulder press con manubri (da seduto)","3","8-10",90],["r3","Pulley basso (rematore seduto, triangolo)","3","10",90],["r4","Alzate laterali con manubri (in piedi)","3","12-15",60],["r5","Pushdown ai cavi (corda, tricipiti)","3","10-15",60],["r6","Curl bilanciere (in piedi, bicipiti)","3","8-10",60],["r7","Curl inverso barra EZ (presa prona)","2","12-15",60]]),
  T("d1","Lower",[3],[["r0","V-Squat","4","8-10",120],["legext","Leg extension (macchina)","3","10-12",90],["r3","Leg curl sdraiato (macchina)","4","10-12",90],["r4","Polpacci alla leg press (punte dei piedi)","4","12",60],["r5","Crunch ai cavi (in ginocchio, corda)","3","12-15",60],["r6","Plank (sugli avambracci)","3","40-60 s",60],["r7","Curl polsi bilanciere (palmi in su, su panca)","2","15",45]]),
  T("d2","Full body",[5],[["r0","Leg press (piedi al centro della pedana)","3","10-12",90],["r1","Panca inclinata con manubri (30 gradi)","3","10-12",90],["r2","Rematore con manubrio (appoggiato alla panca)","3","10",90],["r3","Alzate posteriori con manubri (busto inclinato)","3","12-15",60],["r4","Skullcrusher barra EZ (sdraiato su panca piana)","2","12-15",60],["r5","Curl con manubri alternati (da seduto)","3","10-12",60],["r6","Polpacci seduto (macchina)","3","15-20",60],["r7","Sollevamento gambe (sbarra o sui gomiti)","3","10-15",60],["r8","Curl a martello con manubri (da seduto)","2","12-15",45]])]});
const newId=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>"abcdefghijklmnopqrstuvwxyz0123456789"[b%36]).join("");

let planText=null, planDays=[];
function days(){
  const t=store.get("plan","v")||"";
  if(t!==planText){planText=t;try{planDays=readPlan(JSON.parse(t))}catch(e){planDays=[]}}
  return planDays;
}
// accetta solo una scheda ben formata, da qualunque parte arrivi
function readPlan(p){
  const str=(v,n)=>String(v??"").slice(0,n), id=v=>/^[a-z0-9]{1,12}$/.test(v)?v:newId();
  return (Array.isArray(p?.days)?p.days:[]).slice(0,7).map(d=>({id:id(d.id),name:str(d.name,24)||"Allenamento",wd:(Array.isArray(d.wd)?d.wd:[]).filter(n=>Number.isInteger(n)&&n>=0&&n<7),
    ex:(Array.isArray(d.ex)?d.ex:[]).slice(0,25).map(e=>({id:id(e.id),name:str(e.name,70),s:str(e.s,6),r:str(e.r,12),rest:Math.min(900,Math.max(5,parseInt(e.rest)||90))}))}));
}
const wdText=list=>[...new Set(list.flatMap(d=>d.wd))].sort().join(",");
function savePlan(list,from){
  store.put("plan","v",JSON.stringify({days:list}));
  // i giorni di allenamento valgono da una data in poi: cambiarli non tocca le settimane passate
  if(from||wdText(list)!==lastDays())store.put("days",from||iso(new Date()),wdText(list));
  store.merge({});
}
const versions=()=>Object.entries(store.data.days||{}).filter(([k])=>/^\d{4}-\d\d-\d\d$/.test(k)).sort((a,b)=>a[0]<b[0]?-1:1);
const lastDays=()=>versions().at(-1)?.[1];
function planned(d){
  const id=iso(d);let v="";
  for(const [k,x] of versions())if(k<=id)v=x;
  return v.split(",").includes(String(d.getDay()));
}
const slotOf=d=>days().findIndex(x=>x.wd.includes(d.getDay()));

// Allenamenti di fila, stessa regola della classifica: ogni settimana vale se ne fai almeno quanti in programma.
function streak(now=new Date()){
  const today=iso(now), mon=monday(now);let total=0;
  for(let i=0;i<520;i++){
    let req=0,done=0,free=0;
    for(let n=0;n<7;n++){
      const d=plus(mon,n-7*i), id=iso(d), ok=id<=today&&mark(id)==="ok";
      if(planned(d))req++;if(ok)done++;else if(id>=today)free++;
    }
    if(!req)break;
    if(!i&&done+free<req)return Math.min(done,req);
    if(i&&done<req)break;
    total+=Math.min(done,req);
  }
  return total;
}
