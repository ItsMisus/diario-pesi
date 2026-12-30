// Dati: prima sul dispositivo, poi nel database. Ogni valore è una riga "documento|campo".
const LS={
  get(k,d){try{return JSON.parse(localStorage.getItem("dp_"+k))??d}catch(e){return d}},
  set(k,v){try{localStorage.setItem("dp_"+k,JSON.stringify(v));return true}catch(e){return false}},
  del(k){try{localStorage.removeItem("dp_"+k)}catch(e){}}
};
const store={
  uid:null, data:{}, pend:{}, ready:false, failed:false, offline:false, busy:false, again:false, timer:0, pulledAt:0,
  onData(){}, onStatus(){}, onSynced(){},

  get(doc,f){return this.data[doc]?.[f]},
  docs(){return Object.keys(this.data)},
  keep(){this.failed=!(LS.set(this.uid+"_data",this.data)&&LS.set(this.uid+"_pend",this.pend));this.onStatus()},
  put(doc,f,v){(this.data[doc]??={})[f]=v;this.pend[doc+"|"+f]=v},
  edit(doc,f,v){this.put(doc,f,v);this.keep();clearTimeout(this.timer);this.timer=setTimeout(()=>this.sync(),700)},
  merge(docs){for(const [d,fs] of Object.entries(docs))for(const [f,v] of Object.entries(fs))this.put(d,f,v);this.keep();this.onData();this.sync()},

  open(uid){
    this.uid=uid;this.data=LS.get(uid+"_data",{});this.pend=LS.get(uid+"_pend",{});this.pulledAt=0;
    this.ready=!!LS.get(uid+"_pulled",false);this.offline=false;
    this.onStatus();if(this.ready)this.onData(true);
    navigator.storage?.persist?.().catch(()=>{});
    return this.sync(true);
  },
  close(forget){
    const u=this.uid;clearTimeout(this.timer);
    if(forget&&u)for(const k of ["_data","_pend","_pulled"])LS.del(u+k);
    this.uid=null;this.data={};this.pend={};this.ready=false;
  },

  async push(uid){
    const sent={...this.pend}, keys=Object.keys(sent);
    const done=ks=>{for(const k of ks)if(this.pend[k]===sent[k])delete this.pend[k]};
    const send=ks=>sb.from("entries").upsert(ks.map(k=>{const [doc,field]=k.split("|");return {user_id:uid,doc,field,value:String(sent[k])}}),{onConflict:"user_id,doc,field"});
    for(let i=0;i<keys.length;i+=400){
      const part=keys.slice(i,i+400), {error}=await send(part);
      if(this.uid!==uid)return;
      if(!error)done(part);
      else if(/^23/.test(error.code||"")){ // un valore non valido non deve bloccare gli altri
        for(const k of part){const r=await send([k]);if(this.uid!==uid)return;if(!r.error||/^23/.test(r.error.code||""))done([k]);else throw r.error}
      }else throw error;
      this.keep();
    }
    return keys.some(k=>/^(cal|days)/.test(k));
  },
  async pull(uid){
    const next={};
    for(let from=0;;from+=1000){
      const {data,error}=await sb.from("entries").select("doc,field,value").order("doc").order("field").range(from,from+999);
      if(error)throw error;
      if(this.uid!==uid)return;
      for(const r of data)(next[r.doc]??={})[r.field]=r.value;
      if(data.length<1000)break;
    }
    for(const [k,v] of Object.entries(this.pend)){const [d,f]=k.split("|");(next[d]??={})[f]=v}
    const flat=o=>JSON.stringify(Object.keys(o).sort().map(d=>[d,Object.entries(o[d]).sort()]));
    const first=!this.ready, changed=first||flat(next)!==flat(this.data);
    this.data=next;this.ready=true;this.pulledAt=Date.now();LS.set(uid+"_pulled",true);this.keep();
    if(changed)this.onData(first);
  },
  async sync(pull){
    const uid=this.uid;if(!uid)return;
    if(this.busy){this.again=this.again||(pull?"pull":"push");return}
    clearTimeout(this.timer);this.busy=true;
    try{
      const streak=await this.push(uid);
      if(this.uid===uid&&pull)await this.pull(uid);
      this.offline=false;if(streak&&this.uid===uid)this.onSynced();
    }catch(e){this.offline=true;if(this.uid===uid)this.timer=setTimeout(()=>this.sync(!this.ready),15000)}
    this.busy=false;this.onStatus();
    const a=this.again;this.again=false;
    if(a)this.sync(a==="pull");else if(!this.offline&&Object.keys(this.pend).length)this.sync();
  }
};
addEventListener("online",()=>store.sync(true));
addEventListener("pagehide",()=>store.sync());
document.addEventListener("visibilitychange",()=>{if(document.hidden)store.sync();else if(Date.now()-store.pulledAt>60000)store.sync(true)});
