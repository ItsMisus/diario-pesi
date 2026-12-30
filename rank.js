/* Classifica */
let rankTurn=0;
async function rankLoad(){
  const turn=++rankTurn;
  if(!$("board").children.length)$("board").append(...Array.from({length:5},()=>el("li","wait")));
  const {data,error}=await sb.rpc("leaderboard");
  if(turn!==rankTurn)return;
  if(error){$("board").replaceChildren();$("rmsg").textContent=navigator.onLine?"Non riesco a caricare la classifica, riprova tra poco.":"Per vedere la classifica serve internet.";return}
  const me=data.find(r=>r.me);
  $("mine").hidden=$("leave").hidden=!me;$("join").hidden=!!me;
  if(me){$("mname").textContent=me.nickname;count("mpos",me.pos);count("mstreak",me.streak)}
  $("rmsg").textContent=data.length?"":"Non c’è ancora nessuno. Puoi essere il primo.";
  $("board").replaceChildren(...data.map(r=>{const li=el("li",r.me?"me":"");li.append(el("span","",r.pos),el("span","",r.nickname),el("span","big",r.streak));return li}));
}
$("join").onsubmit=async e=>{
  e.preventDefault();
  const b=$("join").querySelector("button");b.disabled=true;$("rmsg").textContent="";
  await store.sync();
  const {error}=await sb.rpc("join_ranking",{nick:$("nick").value.trim(),zone:Intl.DateTimeFormat().resolvedOptions().timeZone||"Europe/Rome"});
  b.disabled=false;
  if(error)$("rmsg").textContent=error.code==="23505"?"Questo nickname è già preso.":error.code==="23514"?"Usa da 3 a 20 lettere, numeri, punti o trattini bassi.":"Non è andata, controlla la connessione e riprova.";
  else{await rankLoad();enter([$("mine"),...$("board").children])}
};
$("leave").onclick=async()=>{
  const {error}=await sb.rpc("leave_ranking");
  if(error)$("rmsg").textContent="Non è andata, riprova.";else rankLoad();
};
