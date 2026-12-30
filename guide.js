/* Guida agli esercizi. Disegni: Everkinetic, CC BY-SA 4.0 (vedi img/LICENZA.md). Testi scritti per questa app.
   G(nome, altri nomi, gruppo, muscoli, disegno, passaggi, errore da evitare, nota) */
const GROUPS=["Petto","Schiena","Spalle","Braccia","Gambe","Addome"];
const G=(name,alt,group,muscles,img,steps,avoid,note)=>({name,alt:alt?alt.split("|"):[],group,muscles,img,steps:steps.split("|"),avoid,note});
const GUIDE=[
G("Panca piana","panca piana bilanciere|distensioni panca piana|bench press",0,"Petto, tricipiti, spalle","0042","Sdraiati con i piedi ben appoggiati e le scapole strette contro la panca.|Impugna il bilanciere poco più largo delle spalle.|Scendi controllando fino a sfiorare il petto.|Spingi verso l’alto fino a distendere le braccia.","Rimbalzare il bilanciere sul petto o staccare il sedere dalla panca.","Con carichi pesanti fatti assistere o usa i fermi di sicurezza."),
G("Panca piana con manubri","distensioni manubri panca piana",0,"Petto, tricipiti, spalle","0055","Sdraiati con i manubri ai lati del petto e le scapole strette.|Spingi verso l’alto avvicinando i manubri senza sbatterli.|Scendi piano finché i gomiti sono circa all’altezza della panca.","Aprire i gomiti a 90 gradi: tienili un po’ più vicini al busto."),
G("Panca inclinata","panca inclinata bilanciere",0,"Parte alta del petto, spalle, tricipiti","0043","Inclina lo schienale a circa 30 gradi.|Scendi con il bilanciere verso la parte alta del petto.|Spingi fino a distendere le braccia.","Inclinare troppo la panca: il lavoro passa quasi tutto alle spalle."),
G("Panca inclinata con manubri","",0,"Parte alta del petto, spalle, tricipiti","0061","Inclina lo schienale a circa 30 gradi e porta i manubri ai lati del petto.|Spingi verso l’alto tenendo i polsi dritti.|Scendi lentamente fino a sentire il petto allungarsi.","Inarcare molto la schiena per spingere più peso."),
G("Chest press","chest press macchina|pressa petto",0,"Petto, tricipiti, spalle","0066","Regola il sedile: le maniglie devono stare a metà petto.|Tieni schiena e testa appoggiate.|Spingi in avanti senza bloccare i gomiti di scatto.|Torna indietro lentamente.","Staccare le spalle dallo schienale."),
G("Croci ai cavi","croci cavi|croci cavo|cable crossover",0,"Petto","0048","Mettiti al centro con una maniglia per mano e il busto appena in avanti.|Tieni i gomiti leggermente piegati e fermi.|Avvicina le mani davanti a te come in un abbraccio.|Riapri piano fino a sentire il petto allungarsi.","Piegare e distendere i gomiti: diventa una spinta."),
G("Croci con manubri","croci|croci panca",0,"Petto","0056","Sdraiati con i manubri sopra il petto e i gomiti appena piegati.|Apri le braccia ad arco fino all’altezza delle spalle.|Richiudi con lo stesso arco.","Usare troppo peso o scendere oltre il punto in cui la spalla è comoda."),
G("Dip","dips|parallele|dip parallele",0,"Petto, tricipiti, spalle","0054","Sostieniti alle parallele con le braccia distese.|Scendi piegando i gomiti, busto un po’ in avanti per usare di più il petto.|Fermati quando le braccia sono circa parallele a terra.|Risali spingendo.","Scendere troppo o alzare le spalle verso le orecchie."),
G("Piegamenti","push up|pushup|flessioni",0,"Petto, tricipiti, addome","0077","Mani poco più larghe delle spalle, corpo dritto dalla testa ai talloni.|Scendi fino a sfiorare terra con il petto.|Spingi tenendo addome e glutei contratti.","Lasciar cadere il bacino. Se è difficile, appoggia le ginocchia."),
G("Lat machine","lat machine avanti|lat pulldown|lat",1,"Dorsali, bicipiti","0095","Blocca le cosce sotto i cuscini e impugna la barra.|Porta le spalle in basso, poi tira la barra verso la parte alta del petto.|Pensa a portare i gomiti verso i fianchi.|Risali lentamente fino a distendere le braccia.","Dondolare all’indietro o tirare la barra dietro la testa.","Nel disegno la presa è stretta: con la barra larga il movimento è lo stesso."),
G("Trazioni","trazioni sbarra|pull up|pullup|chin up",1,"Dorsali, bicipiti","0087","Appenditi alla sbarra con le braccia distese.|Abbassa le spalle e tira finché il mento supera la sbarra.|Scendi controllando.","Darsi slancio con le gambe. Per iniziare usa un elastico o la macchina assistita."),
G("Pulley basso","pulley|rematore pulley|pulley triangolo|seated row",1,"Dorsali, centro schiena, bicipiti","0025","Siediti con le ginocchia un po’ piegate e la schiena dritta.|Tira la maniglia verso l’ombelico stringendo le scapole.|Torna avanti lentamente senza incurvarti.","Oscillare con il busto per tirare più peso."),
G("Rematore con bilanciere","rematore bilanciere|rematore",1,"Dorsali, centro schiena, bicipiti","0028","Ginocchia morbide, busto inclinato in avanti e schiena dritta.|Tira il bilanciere verso l’addome.|Scendi controllando senza cambiare posizione.","Curvare la schiena. Se la zona lombare dà fastidio, scegli il pulley."),
G("Rematore con manubrio","rematore manubrio|rematore manubri",1,"Dorsali, bicipiti","0024","Appoggia una mano e un ginocchio sulla panca, schiena dritta.|Tira il manubrio verso il fianco tenendo il gomito vicino al corpo.|Scendi piano fino a distendere il braccio.","Ruotare il busto per sollevare il manubrio."),
G("T-bar","t bar|rematore t bar",1,"Dorsali, centro schiena, bicipiti","0029","Sali sulla pedana, piega un po’ le ginocchia e inclina il busto a schiena dritta.|Tira le maniglie verso l’addome.|Scendi controllando.","Alzare il busto a ogni ripetizione."),
G("Pullover","pullover manubrio",1,"Dorsali, petto","0079","Sdraiati tenendo un manubrio sopra il petto con entrambe le mani.|Porta le braccia dietro la testa con i gomiti appena piegati.|Torna su con lo stesso arco.","Forzare la discesa se la spalla è rigida."),
G("Pulldown a braccia tese","pulldown braccia tese|pull down braccia tese",1,"Dorsali","0092","In piedi davanti al cavo alto, braccia distese in avanti.|Porta la barra verso le cosce tenendo le braccia quasi tese.|Risali lentamente.","Piegare i gomiti e trasformarlo in una spinta."),
G("Iperestensioni","hyperextension|hyperextensions|panca lombare",1,"Zona lombare, glutei, femorali","0103","Blocca i piedi e appoggia le anche al cuscino.|Scendi con la schiena dritta.|Risali finché il corpo è in linea.","Inarcare la schiena in alto oltre la linea del corpo."),
G("Scrollate","scrollate manubri|shrug",1,"Trapezi","0005","In piedi con i manubri lungo i fianchi.|Alza le spalle dritte verso le orecchie.|Fermati un attimo e scendi piano.","Ruotare le spalle."),
G("Face pull","facepull",2,"Parte posteriore delle spalle, trapezi","","Metti il cavo all’altezza del viso con la corda.|Tira verso il viso aprendo i gomiti verso l’esterno.|Stringi le scapole, poi torna lentamente.","Usare troppo peso e inclinarsi all’indietro."),
G("Shoulder press","shoulder press macchina|lento avanti macchina",2,"Spalle, tricipiti","","Regola il sedile: le maniglie devono stare all’altezza delle spalle.|Tieni la schiena appoggiata e spingi verso l’alto.|Scendi lentamente.","Staccare la schiena dallo schienale."),
G("Shoulder press con manubri","lento avanti manubri|lento manubri|military press manubri",2,"Spalle, tricipiti","0004","Seduto con la schiena appoggiata, manubri all’altezza delle orecchie.|Spingi verso l’alto fino a distendere le braccia.|Scendi controllando.","Inarcare la zona lombare: tieni l’addome contratto.","Nel disegno c’è il bilanciere: con i manubri il movimento è lo stesso."),
G("Military press","military press bilanciere|lento avanti|lento avanti bilanciere",2,"Spalle, tricipiti","0004","Tieni il bilanciere davanti alle spalle, polsi dritti.|Spingi sopra la testa contraendo addome e glutei.|Scendi fino all’altezza del mento.","Piegarsi all’indietro per spingere."),
G("Alzate laterali","alzate laterali manubri|lateral raise",2,"Spalle","0018","In piedi, manubri lungo i fianchi e gomiti appena piegati.|Alza le braccia di lato fino all’altezza delle spalle.|Scendi lentamente.","Darsi slancio con il busto: meglio meno peso."),
G("Alzate frontali","alzate frontali manubri",2,"Parte anteriore delle spalle","0033","In piedi con i manubri davanti alle cosce.|Alza un braccio in avanti fino all’altezza delle spalle.|Scendi piano e cambia braccio.","Dondolare con la schiena."),
G("Alzate posteriori","alzate posteriori manubri|alzate 90|croci inverse",2,"Parte posteriore delle spalle","0032","Inclina il busto in avanti a schiena dritta. Puoi appoggiare la fronte alla panca.|Apri le braccia di lato con i gomiti appena piegati.|Scendi lentamente.","Tirare i gomiti indietro come in un rematore."),
G("Tirate al mento","tirate mento|upright row",2,"Spalle, trapezi","0014","In piedi, bilanciere davanti alle cosce con presa larga quanto le spalle.|Tira verso l’alto guidando con i gomiti fino al petto.|Scendi piano.","Salire oltre le spalle: può dare fastidio all’articolazione."),
G("Curl con bilanciere","curl bilanciere|curl bicipiti bilanciere",3,"Bicipiti","0211","In piedi, gomiti vicini ai fianchi.|Porta il bilanciere verso le spalle muovendo solo gli avambracci.|Scendi lentamente fino a distendere le braccia.","Spingere con la schiena per salire."),
G("Curl con manubri","curl manubri|curl bicipiti|curl bicipiti manubri",3,"Bicipiti","0224","In piedi o seduto, manubri ai fianchi.|Solleva ruotando il palmo verso l’alto.|Scendi controllando.","Portare i gomiti in avanti."),
G("Curl alternato","curl manubri alternati|curl alternati|curl alternato manubri",3,"Bicipiti","0223","Manubri ai fianchi, gomiti fermi.|Solleva un braccio alla volta ruotando il palmo verso l’alto.|Scendi piano prima di cambiare braccio.","Oscillare con il busto a ogni ripetizione."),
G("Curl a martello","curl martello|hammer curl|curl martello manubri",3,"Bicipiti, avambracci","0227","Tieni i manubri con i palmi rivolti uno verso l’altro.|Solleva senza ruotare il polso.|Scendi lentamente.","Muovere i gomiti avanti e indietro."),
G("Curl barra EZ","curl ez",3,"Bicipiti","0226","Impugna la barra sulle parti inclinate, gomiti ai fianchi.|Solleva verso le spalle.|Scendi piano fino in fondo.","Accorciare la discesa."),
G("Curl inverso","reverse curl|curl presa prona",3,"Avambracci, bicipiti","0257","Impugna il peso con i palmi verso il basso.|Solleva tenendo i gomiti ai fianchi e i polsi dritti.|Scendi lentamente.","Piegare i polsi. Serve meno peso del curl normale.","Nel disegno ci sono i manubri: con la barra EZ il movimento è lo stesso."),
G("Curl panca Scott","panca scott|curl scott|preacher curl",3,"Bicipiti","0239","Appoggia bene le braccia al cuscino.|Solleva il peso verso le spalle.|Scendi piano, fermandoti appena prima di distendere del tutto.","Lasciar cadere il peso in basso."),
G("Curl di concentrazione","curl concentrazione|curl concentrato",3,"Bicipiti","0220","Seduto, appoggia il gomito all’interno della coscia.|Solleva il manubrio verso la spalla.|Scendi lentamente.","Aiutarsi con la spalla."),
G("Curl polsi","wrist curl|curl polso",3,"Avambracci","","Appoggia gli avambracci sulla panca o sulle cosce, palmi in su e polsi fuori dal bordo.|Lascia scendere il peso aprendo il polso.|Richiudi il polso verso l’alto.","Usare troppo peso: il movimento è piccolo e controllato."),
G("Pushdown ai cavi","pushdown|push down|pushdown corda|tricipiti cavi|tricipiti cavo",3,"Tricipiti","0206","In piedi davanti al cavo alto, gomiti vicini ai fianchi.|Spingi verso il basso fino a distendere le braccia.|Risali fino a circa 90 gradi.","Allontanare i gomiti dal corpo."),
G("French press","french press bilanciere|estensioni testa|estensioni sopra testa",3,"Tricipiti","0193","Seduto, peso sopra la testa a braccia distese.|Piega i gomiti e scendi dietro la testa.|Distendi di nuovo le braccia.","Aprire molto i gomiti o inarcare la schiena."),
G("Skullcrusher","skull crusher|french press sdraiato",3,"Tricipiti","0179","Sdraiato, peso sopra il petto a braccia distese.|Piega solo i gomiti e scendi verso la testa o appena dietro.|Risali distendendo le braccia.","Muovere le spalle o scendere in fretta."),
G("Kickback","kickback tricipiti|kick back",3,"Tricipiti","0204","Un ginocchio e una mano sulla panca, busto inclinato.|Tieni il braccio lungo il fianco e il gomito fermo.|Distendi il braccio all’indietro, poi torna piano.","Abbassare il gomito durante il movimento."),
G("Dip su panca","dip panca|bench dip",3,"Tricipiti","0162","Mani sul bordo della panca dietro di te, gambe in avanti.|Scendi piegando i gomiti all’indietro.|Risali spingendo sulle mani.","Scendere troppo: può stressare le spalle."),
G("Squat","squat bilanciere|back squat",4,"Quadricipiti, glutei","0122","Bilanciere sulla parte alta della schiena, piedi larghi quanto le spalle.|Scendi piegando anche e ginocchia, petto aperto.|Risali spingendo su tutto il piede.","Far cadere le ginocchia verso l’interno o curvare la schiena.","Con carichi pesanti usa i fermi di sicurezza."),
G("Front squat","squat frontale",4,"Quadricipiti, glutei","0138","Bilanciere davanti sulle spalle, gomiti alti.|Scendi tenendo il busto dritto.|Risali spingendo su tutto il piede.","Abbassare i gomiti: il busto cade in avanti."),
G("Squat al multipower","squat multipower|squat smith machine",4,"Quadricipiti, glutei","0124","Bilanciere sulla parte alta della schiena, piedi leggermente avanti.|Scendi controllando.|Risali senza bloccare di scatto le ginocchia.","Staccare i talloni."),
G("Hack squat","",4,"Quadricipiti, glutei","0123","Schiena e spalle ben appoggiate, piedi al centro della pedana.|Scendi finché resti con la zona lombare appoggiata.|Risali spingendo su tutto il piede.","Bloccare le ginocchia di scatto in alto."),
G("V-Squat","v squat",4,"Quadricipiti, glutei","0123","Spalle sotto i cuscini, schiena appoggiata, piedi al centro della pedana.|Scendi controllando con le ginocchia in linea con le punte.|Risali senza bloccare di scatto le ginocchia.","Scendere fino a staccare la zona lombare.","Nel disegno c’è una hack squat, una macchina simile."),
G("Leg press","pressa|pressa gambe",4,"Quadricipiti, glutei","0127","Schiena e bacino appoggiati, piedi al centro della pedana.|Scendi portando le ginocchia verso il petto.|Spingi senza bloccare di scatto le ginocchia.","Staccare il bacino dal sedile in basso."),
G("Leg extension","",4,"Quadricipiti","0142","Allinea il ginocchio al perno della macchina, cuscino sopra le caviglie.|Distendi le gambe e fermati un attimo.|Scendi lentamente.","Dare calci al peso con slancio."),
G("Leg curl sdraiato","leg curl|lying leg curl",4,"Femorali","0117","Sdraiato, cuscino appena sopra i talloni.|Piega le gambe verso i glutei.|Scendi piano fino quasi a distenderle.","Alzare il bacino dalla panca."),
G("Leg curl seduto","seated leg curl",4,"Femorali","0119","Seduto con le cosce bloccate, cuscino dietro le caviglie.|Piega le gambe verso il basso.|Torna su lentamente.","Lasciar risalire il peso di colpo."),
G("Affondi","affondi manubri|affondi bilanciere|lunges",4,"Quadricipiti, glutei","0115","In piedi con i manubri ai fianchi.|Fai un passo avanti e scendi finché il ginocchio dietro sfiora terra.|Spingi sul piede davanti per tornare.","Fare un passo troppo corto e perdere l’equilibrio."),
G("Affondi bulgari","affondi bulgari manubri|squat bulgaro|bulgarian split squat",4,"Quadricipiti, glutei","","Appoggia il dorso di un piede sulla panca dietro di te.|Scendi sulla gamba davanti tenendo il busto stabile.|Risali spingendo sul piede davanti.","Stare troppo vicino alla panca."),
G("Stacco da terra","stacco|deadlift|stacchi|stacco terra|stacchi terra",4,"Glutei, femorali, schiena","","Piedi sotto il bilanciere, presa appena fuori dalle gambe.|Schiena dritta, petto aperto e addome contratto.|Spingi con le gambe e sali tenendo il bilanciere vicino al corpo.|Scendi allo stesso modo.","Curvare la schiena. Impara con poco peso e fatti controllare da un istruttore."),
G("Stacco rumeno","stacco rumeno manubri|stacco rumeno bilanciere|stacchi rumeni|romanian deadlift",4,"Femorali, glutei","0118","In piedi, peso davanti alle cosce e ginocchia morbide.|Porta indietro il bacino e scendi a schiena dritta.|Fermati quando senti tirare dietro le cosce, poi risali.","Curvare la schiena per arrivare più in basso.","Tieni la schiena più dritta di come appare nel disegno."),
G("Hip thrust","",4,"Glutei, femorali","","Schiena alta appoggiata alla panca, peso sul bacino protetto da un cuscino.|Spingi sui talloni e alza il bacino finché il busto è parallelo a terra.|Fermati un attimo e scendi piano.","Inarcare la schiena in alto."),
G("Ponte glutei","ponte glutei terra|glute bridge|ponte",4,"Glutei","0109","Sdraiato con le ginocchia piegate e i piedi a terra.|Alza il bacino contraendo i glutei.|Scendi lentamente.","Spingere con la schiena invece che con i glutei."),
G("Adductor machine","adductor|adduttori|adduttori macchina",4,"Interno coscia","0157","Seduto con la schiena appoggiata e i cuscini all’interno delle ginocchia.|Chiudi le gambe.|Riapri lentamente.","Aprire di colpo o forzare l’apertura."),
G("Abductor machine","abductor|abduttori|abduttori macchina",4,"Glutei laterali","0156","Seduto con i cuscini all’esterno delle ginocchia.|Apri le gambe.|Richiudi lentamente.","Darsi slancio con il busto."),
G("Calf in piedi","calf|calf raise|polpacci|polpacci piedi",4,"Polpacci","0282","Avampiedi sul rialzo, spalle sotto i cuscini.|Scendi con i talloni fino a sentire allungare.|Sali sulle punte e fermati un attimo.","Rimbalzare in basso."),
G("Calf seduto","calf seduti|polpacci seduto|polpacci seduti",4,"Polpacci","0279","Seduto, cuscino sulle cosce e avampiedi sul rialzo.|Scendi con i talloni.|Sali sulle punte più che puoi.","Fare movimenti corti e veloci."),
G("Calf alla leg press","calf leg press|calf pressa|polpacci leg press|polpacci pressa",4,"Polpacci","0273","Appoggia solo gli avampiedi sul bordo basso della pedana.|Ginocchia quasi distese, ma non bloccate.|Spingi con le punte, poi torna piano.","Togliere i fermi di sicurezza: il piede può scivolare."),
G("Crunch","crunch terra",5,"Addome","0291","Sdraiato con le ginocchia piegate, mani ai lati della testa.|Stacca le spalle da terra arrotolando il busto.|Scendi lentamente.","Tirare il collo con le mani."),
G("Crunch ai cavi","crunch cavi|crunch cavo|cable crunch",5,"Addome","0288","Tieni la corda ai lati della testa davanti al cavo alto.|Arrotola il busto portando i gomiti verso le cosce.|Risali piano.","Tirare con le braccia o piegare solo le anche.","Nel disegno è seduto: in ginocchio il movimento è lo stesso."),
G("Plank","",5,"Addome","","Avambracci a terra, gomiti sotto le spalle.|Corpo dritto dalla testa ai talloni.|Contrai addome e glutei e respira.","Lasciar cadere o alzare troppo il bacino."),
G("Plank laterale","side plank|side plank",5,"Addome laterale","0113","Su un fianco, gomito o mano sotto la spalla.|Alza il bacino finché il corpo è in linea.|Resta fermo respirando, poi cambia lato.","Lasciar scendere il fianco."),
G("Sollevamento gambe","leg raise|leg raises|alzate gambe",5,"Addome, flessori dell’anca","0021","Sdraiato con le mani sotto il bacino.|Solleva le gambe insieme.|Scendi piano, fermandoti prima che la schiena si stacchi.","Inarcare la schiena in discesa. Se succede, piega le ginocchia.","Alla sbarra il principio è lo stesso: alza le gambe senza dondolare."),
G("Crunch inverso","reverse crunch",5,"Addome","0287","Sdraiato con le ginocchia piegate.|Porta le ginocchia verso il petto staccando il bacino.|Scendi piano.","Usare lo slancio delle gambe."),
G("Bicicletta","crunch bicicletta|bicycle crunch",5,"Addome","0284","Sdraiato, mani ai lati della testa.|Porta un gomito verso il ginocchio opposto.|Alterna i lati lentamente.","Andare di fretta e tirare il collo."),
G("Russian twist","",5,"Addome laterale","","Seduto con le ginocchia piegate e il busto un po’ indietro.|Ruota il busto da un lato all’altro a schiena dritta.|Muoviti lentamente.","Muovere solo le braccia o curvare la schiena.")
];
const words=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\(.*?\)/g," ").split(/[^a-z0-9]+/).filter(w=>w&&!["con","alla","al","allo","ai","agli","su","sul","sulla","da","di","in","a","il","la","per","sopra"].includes(w));
// parole che non cambiano l'esercizio: tutto il resto deve combaciare, meglio nessuna guida che una sbagliata
const SAME=new Set(["macchina","bilanciere","manubri","manubrio","barra","ez","cavi","cavo","corda","seduto","piedi","presa","larga","triangolo"]);
const KEYS=GUIDE.flatMap(g=>[g.name,...g.alt].map(n=>({g,w:words(n)})));
const GUIDE_NAMES=GUIDE.flatMap(g=>[g.name,...g.alt]);
function guideFor(name){
  const n=words(name);let best=null,score=0;
  for(const {g,w} of KEYS){
    if(!w.every(x=>n.includes(x)))continue;
    if(!n.every(x=>w.includes(x)||SAME.has(x)))continue;
    if(w.length>score){best=g;score=w.length}
  }
  return best;
}
// distanza tra due parole: quante lettere vanno cambiate, aggiunte, tolte o scambiate
function typos(a,b){
  const m=Array.from({length:a.length+1},(_,i)=>[i,...Array(b.length).fill(0)]);
  for(let j=1;j<=b.length;j++)m[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){
    m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
    if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])m[i][j]=Math.min(m[i][j],m[i-2][j-2]+1);
  }
  return m[a.length][b.length];
}
// quanto una parola scritta (anche a metà) somiglia a una dell'esercizio
function near(q,w){
  if(w===q)return 4;
  if(w.startsWith(q))return 3;
  if(q.length<4)return 0;
  const cut=[w,w.slice(0,q.length),w.slice(0,q.length+1),w.slice(0,q.length-1)];
  return Math.min(...cut.map(x=>typos(q,x)))<=(q.length>6?2:1)?1.5:0;
}
// esercizi ordinati per somiglianza; ogni parola scritta deve trovare un riscontro
function findExercises(text){
  const q=words(text);if(!q.length)return [];
  const best=new Map();
  const glued=q.join("");
  const rate=(w,scale)=>{
    if(q.length===1&&w.length>1&&glued.length>3&&w.join("").startsWith(glued)&&!w[0].startsWith(glued))return scale*3; // "legcurl"
    let s=0;for(let i=0;i<q.length;i++){const r=Math.max(...w.map((x,k)=>{const n=near(q[i],x);return n&&n+(k===i?.5:0)}),0);if(!r)return 0;s+=r}
    return scale*s/q.length-w.length*.05;
  };
  KEYS.forEach(({g,w},k)=>{const s=rate(w,g.name===GUIDE_NAMES[k]?1:.9);if(s>(best.get(g)||0))best.set(g,s)});
  for(const g of GUIDE)if(!best.has(g)){const s=rate(words(g.name+" "+g.muscles),.4);if(s>0)best.set(g,s)}
  return [...best].sort((a,b)=>b[1]-a[1]).map(([g])=>g);
}
const pic=(g,t)=>`img/${g.img}-${t}.svg`;
const IMGS=[...new Set(GUIDE.map(g=>g.img).filter(Boolean))];

/* Schermate: elenco e scheda dell'esercizio */
if(typeof document!=="undefined"){
  let group=-1;
  const drawing=window.drawing=(g,t,alt)=>{const i=el("img","draw");i.src=pic(g,t);i.alt=alt;i.loading="lazy";i.decoding="async";return i};
  window.openHow=g=>{
    $("hname").textContent=g.name;$("hmus").textContent=g.muscles;
    $("hpics").hidden=!g.img;$("hplay").hidden=!g.img||still.matches;
    // le due posizioni sono sovrapposte e si alternano; con "riduci movimento" restano affiancate
    if(g.img)$("hpics").replaceChildren(...["relaxation","tension"].map((t,i)=>drawing(g,t,g.name+", posizione "+(i+1))));
    play(true);
    $("hvideo").href="https://www.youtube.com/results?search_query="+encodeURIComponent("come si fa "+g.name+" tecnica esecuzione palestra");
    $("hsteps").replaceChildren(...g.steps.map(s=>el("li","",s)));
    $("havoid").textContent=g.avoid;$("hnote").textContent=g.note||"";$("hnote").hidden=!g.note;
    $("how").showModal();$("how").scrollTop=0;
  };
  const play=on=>{$("hpics").classList.toggle("stop",!on);$("hplay").textContent=on?"Ferma":"Riprendi"};
  $("hplay").onclick=()=>play($("hpics").classList.contains("stop"));
  const shut=()=>{
    const d=$("how");if(still.matches||!d.open)return d.close();
    d.classList.add("bye");setTimeout(()=>{d.classList.remove("bye");d.close()},170);
  };
  $("hclose").onclick=shut;
  $("how").oncancel=e=>{e.preventDefault();shut()};
  $("how").onclick=e=>{if(e.target===$("how")){const r=e.target.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)shut()}};
  window.guideFill=()=>{
    seg($("ggroups"),["Tutti",...GROUPS],group+1,i=>{group=i-1;guideFill();enter([$("glist")],0,8)});
    const q=$("gq").value.trim(), hit=(q?findExercises(q):GUIDE).filter(g=>group<0||g.group===group);
    $("gnone").hidden=!!hit.length;
    $("glist").replaceChildren(...hit.map(g=>{
      const b=el("button","gitem"), t=el("span"), p=g.img?drawing(g,"tension",""):icon("gym");
      if(!g.img)p.classList.add("draw");
      t.append(el("b","",g.name),el("span","sub",g.muscles));b.append(p,t,icon("r"));b.onclick=()=>openHow(g);return b;
    }));
  };
  $("gq").oninput=guideFill;
  $("dGuide").onclick=()=>openGuide();
  window.openGuide=(q="")=>{$("gq").value=q;group=-1;show("guide")};
  // i disegni della propria scheda si scaricano in anticipo, così ci sono anche offline
  const kept=new Set();
  window.keepDrawings=()=>{for(const g of new Set(days().flatMap(d=>d.ex.map(e=>guideFor(e.name)))))if(g?.img&&!kept.has(g.img)){kept.add(g.img);for(const t of ["relaxation","tension"])fetch(pic(g,t)).catch(()=>{})}};
}
