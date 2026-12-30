/* Accesso, registrazione, uscita */
const MODES={
  login:["Bentornato","Accedi per ritrovare scheda, pesi e presenze.","Accedi","Crea un account"],
  signup:["Diario pesi","Scrivi la tua scheda, segna i pesi e tieni la streak. Controlla bene l’email: serve se dimentichi la password.","Crea account","Ho già un account"],
  forgot:["Password dimenticata","Ti mandiamo un link per sceglierne una nuova.","Invia il link","Torna all’accesso"],
  reset:["Nuova password","Scegli una password di almeno 8 caratteri.","Salva la password",""]
};
let mode="login";
function authMode(m,msg=""){
  mode=m;const [t,s,go,swap]=MODES[m];
  $("atitle").textContent=t;$("asub").textContent=s;$("ago").textContent=go;$("aswap").textContent=swap;$("aswap").hidden=!swap;$("amsg").textContent=msg;
  $("abox-mail").hidden=m==="reset";$("amail").required=m!=="reset";
  $("abox-pass").hidden=m==="forgot";$("apass").required=m!=="forgot";$("apass").autocomplete=m==="login"?"current-password":"new-password";
  $("abox-ok").hidden=m!=="signup";$("aok").required=m==="signup";$("aforgot").hidden=m!=="login";
}
const home=location.origin+location.pathname;
const why2=e=>({invalid_credentials:"Email o password sbagliate.",email_not_confirmed:"Prima conferma l’email: apri il link che ti abbiamo mandato.",user_already_exists:"Esiste già un account con questa email.",email_exists:"Esiste già un account con questa email.",weak_password:"Password troppo debole, scegline una più lunga.",same_password:"Scegli una password diversa da quella di prima.",over_email_send_rate_limit:"Troppe email inviate, riprova tra un’ora.",over_request_rate_limit:"Troppi tentativi, aspetta qualche minuto.",email_address_invalid:"Questa email non è valida.",signup_disabled:"Le registrazioni sono chiuse."}[e.code]||(e.name==="AuthRetryableFetchError"?"Serve internet per accedere.":"Non è andata, riprova."));
$("aswap").onclick=()=>authMode(mode==="login"?"signup":"login");
$("aforgot").onclick=()=>authMode("forgot");
$("aform").onsubmit=async e=>{
  e.preventDefault();
  const email=$("amail").value.trim(), password=$("apass").value;$("ago").disabled=true;$("amsg").textContent="";
  try{
    const r=mode==="login"?await sb.auth.signInWithPassword({email,password}):mode==="signup"?await sb.auth.signUp({email,password,options:{emailRedirectTo:home}}):mode==="forgot"?await sb.auth.resetPasswordForEmail(email,{redirectTo:home}):await sb.auth.updateUser({password});
    if(r.error)$("amsg").textContent=why2(r.error);
    else{
      $("apass").value="";
      if(mode==="signup"&&!r.data.session)authMode("login","Ti abbiamo mandato un’email: apri il link per confermare, poi accedi.");
      else if(mode==="forgot")authMode("login","Se l’email è registrata, riceverai il link tra poco.");
      else if(mode==="reset"){const {data}=await sb.auth.getSession();mode="login";if(data.session)enterApp(data.session.user)}
    }
  }catch(err){$("amsg").textContent="Non è andata, riprova."}
  $("ago").disabled=false;
};

function enterApp(user){
  LS.set("me",{id:user.id,email:user.email});
  if(store.uid===user.id){if(screen==="auth")show(store.ready?(days().length?"home":"edit"):"wait");return}
  if(store.uid)store.close();
  show("wait");store.open(user.id);
}
function leaveApp(forget){
  store.close(forget);LS.del("me");
  if(forget)for(const k of ["week","day","draft","rest"])LS.del(k);
  week=0;day=0;plates=0;if(rest)stopRest();$("board").replaceChildren();$("mine").hidden=$("join").hidden=$("leave").hidden=true;
  $("list").replaceChildren();authMode("login");show("auth");
}
function meFill(){$("email").textContent=LS.get("me",{}).email||"";$("lmsg").textContent="";$("byeok").value="";$("byego").disabled=true}
let sure=false;
$("logout").onclick=async()=>{
  await store.sync();
  if(Object.keys(store.pend).length&&!sure){sure=true;$("lmsg").textContent="Alcune modifiche non sono ancora online: se esci ora le perdi. Tocca di nuovo per uscire comunque.";return}
  sure=false;await sb.auth.signOut({scope:"local"}).catch(()=>{});leaveApp(true);
};
$("byeok").oninput=()=>$("byego").disabled=$("byeok").value.trim().toUpperCase()!=="ELIMINA";
$("bye").onsubmit=async e=>{
  e.preventDefault();$("byego").disabled=true;
  const {error}=await sb.rpc("delete_account");
  if(error){$("lmsg").textContent="Non riesco a eliminare l’account, controlla la connessione e riprova.";$("byego").disabled=false;return}
  await sb.auth.signOut({scope:"local"}).catch(()=>{});leaveApp(true);authMode("signup","Account eliminato.");
};

// senza rete si entra comunque con l'ultimo account usato su questo telefono
authMode("login");
const known=LS.get("me",null);
if(known)enterApp(known);else show("wait");
sb.auth.onAuthStateChange((event,session)=>setTimeout(()=>{
  if(event==="PASSWORD_RECOVERY"){authMode("reset");show("auth");return}
  if(mode==="reset")return;
  if(session)enterApp(session.user);
  else if(event==="SIGNED_OUT"){if(store.uid)leaveApp(false)}
  else if(event==="INITIAL_SESSION"&&!LS.get("auth",null)){
    if(store.uid)leaveApp(false);
    const bad=/error_code=(\w+)/.exec(location.hash);
    authMode(known?"login":"signup",bad?"Il link è scaduto o già usato.":"");show("auth");
  }
}));
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
