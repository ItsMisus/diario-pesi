/* Scheda scritta a mano. La bozza resta sul telefono finché non salvi. */
let draft=null;
const blankEx=()=>({id:newId(),name:"",s:"3",r:"10",rest:90});
const blankDay=()=>({id:newId(),name:"",wd:[],ex:[blankEx()]});
const keepDraft=()=>LS.set("draft",{uid:store.uid,days:draft});
function editOpen(){
  const d=LS.get("draft",null), has=days().length>0;
  draft=d&&d.uid===store.uid&&Array.isArray(d.days)?d.days:has?structuredClone(days()):[blankDay()];
  $("ehello").hidden=has;$("eclose").hidden=!has;$("emsg").textContent="";
  $("etitle").textContent=has?"Modifica la scheda":"Scrivi la tua scheda";
  drawEdit();if(screen!=="edit")show("edit");
}
function input(label,value,set,o={}){
  const box=el("div"), l=el("label","",label), n=el("input");
  l.htmlFor=n.id="e"+newId();n.value=value;n.autocomplete="off";Object.assign(n,o);
  n.oninput=()=>{set(n.value);keepDraft()};box.append(l,n);return box;
}
const act=(name,label,fn,cls="")=>{const b=el("button",cls);b.type="button";b.setAttribute("aria-label",label);b.append(icon(name));b.onclick=()=>{fn();keepDraft();drawEdit()};return b};
// menu sotto il campo con gli esercizi più simili a quello che scrivi
function suggest(box,set){
  const n=box.querySelector("input"), menu=el("div","menu5");let hits=[], at=-1;
  box.classList.add("combo");menu.id=n.id+"m";menu.hidden=true;menu.setAttribute("role","listbox");menu.setAttribute("aria-label","Esercizi suggeriti");
  n.setAttribute("role","combobox");n.setAttribute("aria-autocomplete","list");n.setAttribute("aria-controls",menu.id);n.setAttribute("autocorrect","off");n.spellcheck=false;
  const open=on=>{menu.hidden=!on;n.setAttribute("aria-expanded",on);if(!on){at=-1;n.removeAttribute("aria-activedescendant")}};
  const choose=g=>{n.value=g.name;set(g.name);keepDraft();open(false);n.blur()};
  const mark=i=>{at=i;[...menu.children].forEach((o,k)=>o.setAttribute("aria-selected",k===i));const o=menu.children[i];if(o){n.setAttribute("aria-activedescendant",o.id);o.scrollIntoView({block:"nearest"})}};
  const draw=()=>{
    hits=findExercises(n.value).slice(0,6);
    if(!hits.length||hits[0].name===n.value.trim())return open(false);
    menu.replaceChildren(...hits.map((g,k)=>{
      const o=el("div","opt"), t=el("span"), p=g.img?drawing(g,"tension",""):icon("gym");
      o.id=menu.id+k;o.setAttribute("role","option");o.setAttribute("aria-selected","false");
      p.classList.add("draw");t.append(el("b","",g.name),el("span","sub",g.muscles));o.append(p,t);
      o.onmousedown=e=>e.preventDefault(); // il campo resta attivo finché non scegli
      o.onclick=()=>choose(g);
      return o;
    }));
    menu.scrollTop=0;at=-1;n.removeAttribute("aria-activedescendant");open(true);
  };
  n.addEventListener("input",draw);
  n.addEventListener("focus",()=>{draw();setTimeout(()=>{if(document.activeElement===n)box.scrollIntoView({block:"start",behavior:still.matches?"auto":"smooth"})},250)});
  n.addEventListener("blur",()=>open(false));
  n.addEventListener("keydown",e=>{
    if(menu.hidden)return;
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();mark((at+(e.key==="ArrowDown"?1:-1)+hits.length+(at<0&&e.key==="ArrowUp"?1:0))%hits.length)}
    else if(e.key==="Enter"&&at>=0){e.preventDefault();choose(hits[at])}
    else if(e.key==="Escape")open(false);
  });
  open(false);box.append(menu);
}
function drawEdit(){
  $("edays").replaceChildren(...draft.map((d,di)=>{
    const card=el("div","day"), top=el("div","dtop"), wd=el("div","wd"), add=el("button","btn soft wide","Aggiungi esercizio");
    top.append(input("Nome dell’allenamento",d.name,v=>d.name=v,{maxLength:24,placeholder:"Per esempio Upper"}),act("x","Elimina l’allenamento "+(d.name||di+1),()=>draft.splice(di,1),"round"));
    wd.setAttribute("role","group");wd.setAttribute("aria-label","Giorni della settimana");
    wd.append(...WEEKDAYS.map(([n,short,long])=>{
      const b=el("button","",short);b.setAttribute("aria-label",long);b.setAttribute("aria-pressed",d.wd.includes(n));
      b.onclick=()=>{const on=d.wd.includes(n);draft.forEach(x=>x.wd=x.wd.filter(k=>k!==n));if(!on)d.wd.push(n);keepDraft();drawEdit()};
      return b;
    }));
    card.append(top,wd,...d.ex.map((e,i)=>{
      const box=el("div","exr"), row=el("div","row2");
      box.dataset.ex=e.id;
      row.append(input("Serie",e.s,v=>e.s=v,{maxLength:6,inputMode:"numeric"}),input("Rip.",e.r,v=>e.r=v,{maxLength:12}),input("Rec. (s)",e.rest,v=>e.rest=v,{maxLength:3,inputMode:"numeric"}),
        act("up","Sposta su",()=>{if(i)d.ex.splice(i-1,0,...d.ex.splice(i,1))}),act("x","Elimina esercizio",()=>d.ex.splice(i,1)));
      row.children[3].disabled=!i;
      box.append(input("Esercizio "+(i+1),e.name,v=>e.name=v,{maxLength:70,placeholder:"Scrivi, per esempio lat"}),row);
      suggest(box.firstChild,v=>e.name=v);
      return box;
    }));
    add.disabled=d.ex.length>=25;
    add.onclick=()=>{const e=blankEx();d.ex.push(e);keepDraft();drawEdit();const box=document.querySelector(`[data-ex="${e.id}"]`);enter([box]);box.querySelector("input").focus()};
    card.append(add);return card;
  }));
  $("eadd").disabled=draft.length>=7;
}
$("eadd").onclick=()=>{draft.push(blankDay());keepDraft();drawEdit();const c=$("edays").lastChild;enter([c]);c.scrollIntoView({block:"start",behavior:still.matches?"auto":"smooth"})};
$("esample").onclick=()=>{draft=TEMPLATE().days;keepDraft();drawEdit();enter($("edays").children)};
$("eimport").onclick=()=>$("bfile").click();
$("eclose").onclick=()=>{LS.del("draft");show("gym")};
$("esave").onclick=()=>{
  const list=readPlan({days:draft.map(d=>({...d,name:d.name.trim(),ex:d.ex.map(e=>({...e,name:e.name.trim(),s:String(e.s).trim(),r:String(e.r).trim()})).filter(e=>e.name)}))});
  const bad=!list.length?"Aggiungi almeno un allenamento.":draft.some(d=>!d.name.trim())?"Dai un nome a ogni allenamento.":list.some(d=>!d.ex.length)?"Ogni allenamento deve avere almeno un esercizio.":!list.some(d=>d.wd.length)?"Scegli almeno un giorno della settimana.":"";
  $("emsg").textContent=bad;if(bad)return;
  LS.del("draft");savePlan(list);build();show("gym");
};
all("[data-edit]",b=>b.onclick=editOpen);
