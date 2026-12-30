/* Backup in un file .json. Legge anche quelli della prima versione dell'app, che non contenevano la scheda. */
const bsay=t=>{$("bstate").textContent=t;$("emsg2").textContent=t};
$("bout").onclick=async()=>{
  const file=new File([JSON.stringify({app:"diario-pesi",versione:2,dati:store.data},null,1)],"backup-pesi-"+iso(new Date())+".json",{type:"application/json"});
  try{
    if(navigator.canShare?.({files:[file]}))await navigator.share({files:[file]});
    else{const a=el("a");a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
    bsay("Backup esportato.");
  }catch(e){bsay(e.name==="AbortError"?"Backup annullato.":"Backup non riuscito, riprova.")}
};
$("bin").onclick=()=>$("bfile").click();
$("bfile").onchange=async e=>{
  const f=e.target.files[0];e.target.value="";if(!f)return;
  let clean={};
  try{
    const j=JSON.parse(await f.text());if(j.app!=="diario-pesi")throw 0;
    for(const [d,fields] of Object.entries(j.dati)){
      if(!/^(info|plan|days|w\d{1,4}-[a-z0-9]{1,12}|(cal|log)-\d{4}-\d\d)$/.test(d))continue;
      clean[d]=Object.fromEntries(Object.entries(fields).filter(([k,v])=>/^[A-Za-z0-9-]{1,20}$/.test(k)&&typeof v==="string"&&v.length<=(d==="plan"?40000:500)));
    }
    if(clean.plan?.v)clean.plan={v:JSON.stringify({days:readPlan(JSON.parse(clean.plan.v))})};
    else delete clean.plan;
    if(j.versione===1){
      for(const [d,x] of Object.entries(clean))if(d.startsWith("log-"))for(const k in x)x[k]=x[k].replace(/-([012])$/,"-d$1");
      const mine=days(), old=TEMPLATE().days, first=!mine.length, list=first?old:[...mine,...old.filter(o=>!mine.some(m=>m.id===o.id)).map(o=>({...o,wd:[]}))].slice(0,7);
      clean.plan={v:JSON.stringify({days:list})};
      if(first){
        const marks=Object.entries(clean).filter(([d])=>d.startsWith("cal-")).flatMap(([d,x])=>Object.keys(x).filter(k=>x[k]).map(k=>d.slice(4)+"-"+k)).sort();
        clean.days={[iso(monday(marks[0]?new Date(marks[0]+"T12:00"):new Date()))]:wdText(old)};
      }
    }
  }catch(err){return bsay("Questo file non è un backup di Diario pesi.")}
  LS.del("draft");store.merge(clean);week=lastWeek();LS.set("week",week);build();homeFill();
  bsay("Dati importati.");if(screen==="edit"&&days().length)show("home");
};
