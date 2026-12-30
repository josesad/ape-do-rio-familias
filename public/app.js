/* Sem zoom: bloqueia pinça no iPhone (toque duplo já é bloqueado pelo touch-action no CSS).
   Fica aqui, e não num <script> dentro do HTML, porque a política de segurança (CSP) só roda scripts de arquivo. */
["gesturestart","gesturechange","gestureend"].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()},{passive:false})});
document.addEventListener("touchmove",function(e){if(e.touches.length>1)e.preventDefault()},{passive:false});
/* =========================================================
   Ícones (traço fino)
   ========================================================= */
const IC={
  logo:'<circle cx="12" cy="10" r="3.6"/><path d="M3 17c2.25 0 2.25-1.6 4.5-1.6S9.75 17 12 17s2.25-1.6 4.5-1.6S18.75 17 21 17"/>',
  grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
  cal:'<rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M16 2.5v4M8 2.5v4M3.5 10h17"/>',
  list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r=".8"/><circle cx="4.5" cy="12" r=".8"/><circle cx="4.5" cy="18" r=".8"/>',
  wallet:'<path d="M4 7.5V18a2 2 0 0 0 2 2h13a1 1 0 0 0 1-1v-3"/><path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H17v2.5"/><path d="M4 7.5h15a1 1 0 0 1 1 1V12h-3.5a2 2 0 0 0 0 4H20"/>',
  sliders:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  swap:'<path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  login:'<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="m10 16 4-4-4-4M14 12H4"/>',
  logout:'<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="m16 16 4-4-4-4M20 12H10"/>',
  left:'<path d="m15 18-6-6 6-6"/>',
  right:'<path d="m9 18 6-6-6-6"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  edit:'<path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
  undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  shield:'<path d="M12 21s7.5-3.5 7.5-9.5V5.5L12 3 4.5 5.5v6C4.5 17.5 12 21 12 21z"/><path d="m9 12 2 2 4-4"/>',
  pen:'<path d="M12 20h8"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  lock:'<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  bed:'<path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',
  star:'<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
  /* ícones das despesas */
  ac:'<rect x="2.5" y="5" width="19" height="9" rx="2"/><path d="M6 11h12M8 17.5l-1 2.5M12 17.5V20M16 17.5l1 2.5"/>',
  microwave:'<rect x="2.5" y="5" width="19" height="14" rx="2"/><rect x="5.5" y="8" width="10" height="8" rx="1"/><path d="M18.5 9v.01M18.5 12v.01M18.5 15v.01"/>',
  airfryer:'<path d="M7.5 4h9A2.5 2.5 0 0 1 19 6.5V18a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6.5A2.5 2.5 0 0 1 7.5 4z"/><path d="M5 10h14M10 14.5h4"/><circle cx="12" cy="7" r=".8"/>',
  fridge:'<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M5 10h14M8.5 6v1.5M8.5 13v3"/>',
  stove:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16"/><circle cx="8.5" cy="6" r=".9"/><circle cx="15.5" cy="6" r=".9"/><rect x="7.5" y="12" width="9" height="6" rx="1"/>',
  flame:'<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.4 1.2-3.9 2.5-5 .3 1.6 1.2 2.6 2.3 2.6C11 8 11 5.5 12 3z"/>',
  heater:'<rect x="4" y="4" width="16" height="12" rx="2"/><path d="M8 4v12M12 4v12M16 4v12M7 16v3.5M17 16v3.5"/>',
  window:'<rect x="4" y="3.5" width="16" height="17" rx="1.5"/><path d="M12 3.5v17M4 12h16"/>',
  wifi:'<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r=".9"/>',
  wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.4-3.4a5.5 5.5 0 0 1-7.3 7.3l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a5.5 5.5 0 0 1 7.3-7.3z"/>',
  hammer:'<path d="m14 11-8.6 8.6a1.9 1.9 0 0 1-2.7-2.7L11.3 8.3"/><path d="m9.5 6.5 3-3a2 2 0 0 1 2.8 0l5.2 5.2a1 1 0 0 1 0 1.4l-2.1 2.1a1 1 0 0 1-1.4 0z"/>',
  droplet:'<path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/>',
  zap:'<path d="M13 2.5 4.5 13.5H12l-1 8 8.5-11H12z"/>',
  sparkles:'<path d="M11 3l1.8 4.7 4.7 1.8-4.7 1.8L11 16l-1.8-4.7L4.5 9.5l4.7-1.8z"/><path d="M18.5 14.5v5M16 17h5"/>',
  key:'<circle cx="8" cy="15" r="4.5"/><path d="M11.2 11.8 20 3M16.5 6.5 19 9M14 9l2 2"/>',
  bug:'<rect x="8" y="7" width="8" height="13" rx="4"/><path d="M12 7V5M9.5 4 10.5 6M14.5 4l-1 2M8 11H4.5M8 15H5M16 11h3.5M16 15h3M12 11v9"/>',
  fan:'<circle cx="12" cy="10" r="1.6"/><path d="M12 8.4C12 5 13 2.8 15.3 3.2s.9 4.5-2 5.9M13.4 11.2c3 1.4 4.8 3.3 3.4 5.2s-4.3-1.1-4.7-4.3M10.6 10.9C7.6 12 5 11.7 4.8 9.4s4.1-2.4 5.9-.4"/><path d="M12 12v9M8.5 21h7"/>',
  tv:'<rect x="2.5" y="5" width="19" height="13" rx="2"/><path d="M8 21h8M12 18v3"/>',
  cup:'<path d="M6 3h12l-1.6 16.6A1.6 1.6 0 0 1 14.8 21H9.2a1.6 1.6 0 0 1-1.6-1.4z"/><path d="M6.6 9h10.8"/>',
  plate:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>',
  utensils:'<path d="M6 3v6a2 2 0 0 0 4 0V3M8 3v18"/><path d="M18 21V3c-2.2 1.3-3.5 4-3.5 7.5V13H18"/>',
  pot:'<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M2 10h2M20 10h2M9 7c0-1.5 1.3-2.5 3-2.5s3 1 3 2.5"/>',
  spray:'<path d="M8 9h6v11a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z"/><path d="M9 9V6h4v3M13 6h3l2-2M17.5 8.5h2.5M17.5 11.5H20"/>',
  bulb:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  sofa:'<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M6 18v2M18 18v2"/>',
  building:'<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h.01M12 7h.01M15 7h.01M9 11h.01M12 11h.01M15 11h.01M9 15h.01M15 15h.01M11 21v-4h2v4"/>',
  receipt:'<path d="M6 3h12v18l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4L6 21z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  cart:'<circle cx="9" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/><path d="M2.5 3.5H5l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.2L20.5 8H6"/>',
  tag:'<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.3"/>',
  box:'<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>',
  filter:'<path d="M3.5 4.5h17l-6.5 8v6.2l-4 2.3v-8.5z"/>',
  curtain:'<path d="M3 3.5h18"/><path d="M5 3.5v17c3-1.5 5-6 5.5-17"/><path d="M19 3.5v17c-3-1.5-5-6-5.5-17"/>',
  roller:'<rect x="3" y="3" width="15" height="6" rx="1.5"/><path d="M18 6h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-8v3"/><rect x="10.5" y="14" width="3" height="7" rx="1"/>',
  shower:'<path d="M4 21V7a4 4 0 0 1 8 0"/><path d="M8 7h8"/><path d="M10 11v.01M13 11v.01M16 11v.01M11.5 14v.01M14.5 14v.01M13 17v.01M16 17v.01"/>',
  inbox:'<path d="M3.5 13.5 6 5h12l2.5 8.5V19a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/><path d="M3.5 13.5H8l1.5 2.5h5l1.5-2.5h4.5"/>',
};
const ic=(n,s=20,w=1.8)=>`<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

/* ---------- tipos de despesa (padrão) ---------- */
const EXP_GROUPS=["Serviços","Compras","Contas","Outros"];
const EXP_DEFAULT=[
  ["maodeobra","Mão de obra de terceiros","Serviços","hammer"],["ar-limpeza","Limpeza do ar-condicionado","Serviços","ac"],
  ["ar-conserto","Conserto do ar-condicionado","Serviços","ac"],["internet-tec","Internet / TV (técnico)","Serviços","wifi"],
  ["gas-manut","Gás (manutenção)","Serviços","flame"],["aquecedor","Aquecedor","Serviços","heater"],["janelas","Janelas","Serviços","window"],
  ["encanador","Encanador / vazamento","Serviços","droplet"],["eletricista","Eletricista","Serviços","zap"],["chaveiro","Chaveiro / fechadura","Serviços","key"],
  ["faxina","Faxina / limpeza","Serviços","sparkles"],["dedetizacao","Dedetização","Serviços","bug"],["reparo","Pequenos reparos","Serviços","wrench"],["pintura","Pintura","Serviços","roller"],
  ["ar-compra","Ar-condicionado (compra)","Compras","ac"],["microondas","Micro-ondas","Compras","microwave"],["airfryer","Air fryer","Compras","airfryer"],
  ["geladeira","Geladeira","Compras","fridge"],["fogao","Fogão","Compras","stove"],["ventilador","Ventilador","Compras","fan"],["tv","Televisão","Compras","tv"],
  ["chuveiro","Chuveiro","Compras","shower"],["copos","Copos","Compras","cup"],["pratos","Pratos","Compras","plate"],["talheres","Talheres","Compras","utensils"],
  ["panelas","Panelas","Compras","pot"],["cama-banho","Roupa de cama e banho","Compras","bed"],["prod-limpeza","Produtos de limpeza","Compras","spray"],
  ["lampadas","Lâmpadas","Compras","bulb"],["moveis","Móveis","Compras","sofa"],["cortinas","Cortinas","Compras","curtain"],["utilidades","Utilidades da casa","Compras","box"],
  ["filtro","Troca de filtro","Compras","filter"],["refil-filtro","Refil do filtro","Compras","filter"],
  ["condominio","Condomínio","Contas","building"],["luz","Conta de luz","Contas","zap"],["agua","Conta de água","Contas","droplet"],
  ["gas-conta","Conta de gás","Contas","flame"],["iptu","IPTU","Contas","receipt"],["internet-mensal","Internet (mensalidade)","Contas","wifi"],
  ["outros","Outros","Outros","tag"],
].map(([id,name,group,icon])=>({id,name,group,icon}));
const EXP_ICONS=["hammer","wrench","filter","roller","curtain","ac","microwave","airfryer","fridge","stove","flame","heater","window","wifi","droplet","zap","sparkles","key","bug","fan","tv","shower","cup","plate","utensils","pot","bed","spray","bulb","sofa","box","building","receipt","cart","tag"];
const expTypes=()=>[...EXP_DEFAULT,...(S.expenseTypes||[])];
const expType=id=>expTypes().find(t=>t.id===id);

/* paleta suave para as famílias */
/* saldo que veio dos anos anteriores (até 2025), usado enquanto não for alterado nas configurações */
const SALDO_ANTERIOR_PADRAO=4646.81;
const saldoAnterior=()=>S.config?.saldoAnterior??SALDO_ANTERIOR_PADRAO;

const PALETTE=["#D4899A","#6EA6C4","#D3A867","#9A8DCB","#7DAF8E","#DB9478","#5FADA8","#8F9DB2"];

/* =========================================================
   Estado e utilidades
   ========================================================= */
const S={token:null,me:null,config:null,bookings:[],accounts:[],tab:"painel",cal:null,listFilter:"proximas",famFilter:null,finYear:"todos"};
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
const $=(s,el=document)=>el.querySelector(s);
const $$=(s,el=document)=>[...el.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>(n||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const moneyS=n=>(n||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:Number.isInteger(n||0)?0:2});
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const today=()=>ymd(new Date());
const parse=s=>{const[y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const addDays=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return ymd(d)};
const nights=(a,b)=>Math.round((parse(b)-parse(a))/86400000);
const MES=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
const SEM=["dom","seg","ter","qua","qui","sex","sáb"];

/* ---------- feriados (calculados para qualquer ano) ---------- */
function easter(y){
  const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),
    h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451);
  return new Date(y,Math.floor((h+l-7*m+114)/31)-1,((h+l-7*m+114)%31)+1);
}
const HOL_TYPE={nacional:"Feriado nacional",rio:"Feriado no Rio",carnaval:"Carnaval",facultativo:"Ponto facultativo",data:"Data especial"};
const _hc={};
function holidaysOfYear(y){
  if(_hc[y]) return _hc[y];
  const L=[],e=easter(y);
  const add=(m,d,name,short,type)=>L.push({date:`${y}-${pad(m)}-${pad(d)}`,name,short,type});
  const rel=(n,name,short,type)=>{const d=new Date(e);d.setDate(d.getDate()+n);L.push({date:ymd(d),name,short,type})};
  add(1,1,"Ano Novo","Ano Novo","nacional");
  add(1,20,"São Sebastião, padroeiro do Rio","S. Sebastião","rio");
  rel(-48,"Carnaval (segunda-feira)","Carnaval","carnaval");
  rel(-47,"Carnaval (terça-feira)","Carnaval","carnaval");
  rel(-46,"Quarta-feira de Cinzas","Cinzas","facultativo");
  rel(-2,"Sexta-feira Santa","Sexta Santa","nacional");
  rel(0,"Páscoa","Páscoa","data");
  add(4,21,"Tiradentes","Tiradentes","nacional");
  add(4,23,"Dia de São Jorge","São Jorge","rio");
  add(5,1,"Dia do Trabalho","Trabalho","nacional");
  rel(60,"Corpus Christi","Corpus Christi","facultativo");
  add(9,7,"Independência do Brasil","Independência","nacional");
  add(10,12,"Nossa Senhora Aparecida","Aparecida","nacional");
  add(11,2,"Finados","Finados","nacional");
  add(11,15,"Proclamação da República","República","nacional");
  add(11,20,"Dia da Consciência Negra","Consc. Negra","nacional");
  add(12,24,"Véspera de Natal","Véspera","data");
  add(12,25,"Natal","Natal","nacional");
  add(12,31,"Réveillon (véspera de Ano Novo)","Réveillon","data");
  return _hc[y]=L.sort((a,b)=>a.date.localeCompare(b.date));
}
const holOn=s=>holidaysOfYear(+s.slice(0,4)).filter(x=>x.date===s);
function holBetween(a,b){ /* feriados de a até b, inclusive */
  const out=[];for(let y=+a.slice(0,4);y<=+b.slice(0,4);y++) out.push(...holidaysOfYear(y).filter(x=>x.date>=a&&x.date<=b));return out;
}
const holNames=list=>[...new Set(list.map(x=>x.short))].join(", ");
const bookingsOn=s=>S.bookings.filter(b=>b.checkIn<=s&&s<b.checkOut);

/* ---------- regra de marcações ----------
   Cada família pode ter até maxCommon marcações EM ABERTO de tempo comum e até maxHoliday
   de feriado. A vaga é liberada quando a estadia termina (passa o dia da saída). */
const isHolBooking=b=>holBetween(b.checkIn,b.checkOut).length>0;
/* estadia do Réveillon (inclui a noite de 31/12): vaga garantida da família da vez, fora da conta de marcações */
const isNYStay=(a,b)=>{for(let y=+a.slice(0,4);y<=+b.slice(0,4);y++){const d=`${y}-12-31`;if(a<=d&&d<b)return true}return false};
const isNYBooking=b=>isNYStay(b.checkIn,b.checkOut);
const limits=()=>({total:S.config.maxTotal??2,common:S.config.maxCommon??2,hol:S.config.maxHoliday??2});
function openOf(famId,ignoreId){
  const t=today(),bs=S.bookings.filter(b=>b.familyId===famId&&b.id!==ignoreId&&b.checkOut>t&&!isNYBooking(b));
  return{all:bs,common:bs.filter(b=>!isHolBooking(b)),hol:bs.filter(isHolBooking)};
}
/* duração máxima (qualquer estadia, com ou sem feriado): Réveillon → maxNightsCommon somando os dois anos;
   janeiro e julho → maxNightsPeak; demais meses → maxNightsCommon */
function touchesPeak(a,b){for(let d=a;d<b;d=addDays(d,1)){const m=+d.slice(5,7);if(m===1||m===7)return true}return false}
function maxNightsFor(a,b,isHol){
  if(isNYStay(a,b)) return{max:S.config.maxNightsCommon??10,why:"Réveillon"};
  if(touchesPeak(a,b)) return{max:S.config.maxNightsPeak??6,why:"janeiro e julho"};
  return{max:S.config.maxNightsCommon??10,why:"demais meses"};
}
const quotaTxt=(n,lim)=>lim>0?`${n}/${lim}`:`${n}`;
/* limite de diárias por família em cada ano (padrão 72): conta reservas não canceladas, passadas e futuras */
const maxDaysYear=()=>S.config.maxDaysYear??72;
const nightsInYear=(a,b,y)=>{const s=a>`${y}-01-01`?a:`${y}-01-01`,e=b<`${y+1}-01-01`?b:`${y+1}-01-01`;return Math.max(0,nights(s,e))};
const daysUsed=(famId,y,ignoreId)=>S.bookings.filter(b=>b.familyId===famId&&b.id!==ignoreId).reduce((s,b)=>s+nightsInYear(b.checkIn,b.checkOut,y),0);
/* primeiro ano em que a estadia passaria do limite, ou null */
function daysOver(famId,a,b,ignoreId){const max=maxDaysYear();if(!(max>0))return null;
  for(let y=+a.slice(0,4);y<=+b.slice(0,4);y++){const add=nightsInYear(a,b,y);if(!add)continue;const used=daysUsed(famId,y,ignoreId);if(used+add>max)return{y,used,add,max}}
  return null}

/* ---------- Réveillon: sequência entre as famílias ----------
   Ano Y = Réveillon da noite de 31/12/Y para 01/01/(Y+1). A vez segue a ordem a cada ano;
   quem não vai perde a vez; só dá para ir fora da ordem com troca registrada. */
const NY=()=>S.newYear||{order:[],anchorYear:2025,anchorFamily:"",sinceYear:2026,swaps:[]};
function nyOwners(years){
  const ny=NY(),order=ny.order.filter(id=>S.config.families.some(f=>f.id===id)),n=order.length,start=Math.max(0,order.indexOf(ny.anchorFamily));
  const base=y=>n?order[(((start+(y-ny.anchorYear))%n)+n)%n]:"";
  const m={},get=y=>(m[y]??=base(y));
  for(const s of ny.swaps){const A=get(s.a),B=get(s.b);m[s.a]=B;m[s.b]=A}
  years.forEach(get);return m;
}
const nyOwner=y=>nyOwners([y])[y];
function nyYearsIn(a,b){const out=[];for(let y=+a.slice(0,4);y<=+b.slice(0,4);y++){const d=`${y}-12-31`;if(a<=d&&d<b)out.push(y)}return out}
const nyBooking=y=>S.bookings.find(b=>nyYearsIn(b.checkIn,b.checkOut).includes(y));
const nySwapOf=y=>NY().swaps.filter(s=>s.a===y||s.b===y).slice(-1)[0];
const nyLabel=y=>`${y} → ${y+1}`;
const curNY=()=>+today().slice(0,4);
function newYearSection(){
  const ny=NY(),cy=curNY();if(!ny.order.length) return "";
  const owner=nyOwner(cy),f=fam(owner),bk=nyBooking(cy),sw=nySwapOf(cy);
  const other=s=>s?fam(s.a===cy?s.famB:s.famA).name:"";
  const now=bk?`<span class="pill acc">Marcado</span><span>${range(bk.checkIn,bk.checkOut)} · ${esc(bk.responsible)}</span>`
    :`<span class="pill warn">Ainda não marcou</span><span>${cy===+today().slice(0,4)&&today()>`${cy}-12-31`?"":"A família da vez pode marcar a qualquer momento."}</span>`;
  const rows=[];
  for(let y=cy-2;y<=cy+4;y++){
    if(y<ny.anchorYear&&!nySwapOf(y)) continue;
    const o=nyOwner(y),fo=fam(o),b=nyBooking(y),s=nySwapOf(y);
    let st;
    if(y<cy) st=b?`<span class="pill ok">Foi${b.familyId!==o?": "+esc(fam(b.familyId).name):""}</span>`:y<ny.sinceYear?`<span class="pill ok">Foi</span>`:`<span class="pill mute">Não foi · perdeu a vez</span>`;
    else if(y===cy) st=b?`<span class="pill acc">Marcado</span>`:`<span class="pill warn">Da vez</span>`;
    else st=b?`<span class="pill acc">Marcado</span>`:"";
    rows.push(`<div class="ny-row ${y===cy?"cur":""} ${y<cy?"past":""}" style="--fc:${fo.color}">
      <span class="ny-year num">${nyLabel(y)}</span>
      <span class="nm"><i class="dot"></i><span>${esc(fo.name)}</span>${s?`<span class="pill hot" title="Troca registrada">troca</span>`:""}</span>
      <span class="ny-side">${st}</span></div>`);
  }
  /* cada família no bloco da sua cor, com o Réveillon que passou a ser dela (famA era a dona de "a" e ficou com "b") */
  const lado=(id,y)=>`<div class="ny-lado" style="--fc:${fam(id).color}"><b><i class="dot"></i><span>${esc(fam(id).name)}</span></b><span>ficou com</span><span class="num">${nyLabel(y)}</span></div>`;
  const swaps=ny.swaps.map(s=>`<div class="ny-swap"><div class="ny-par">${lado(s.famA,s.b)}${ic("swap",16,2)}${lado(s.famB,s.a)}</div>
    ${s.by||isAdmin()?`<div class="ny-por"><span>${s.by?`Troca registrada por ${esc(s.by)}`:""}</span>${isAdmin()?`<button class="btn danger sm" data-unswap="${s.id}">Desfazer</button>`:""}</div>`:""}</div>`).join("");
  const seq=ny.order.map(id=>`<span class="ny-passo"><span class="ny-cor" style="--fc:${fam(id).color}"><i class="dot"></i>${esc(fam(id).name)}</span> →</span>`).join(" ");
  return `<section class="sec">
    <div class="sec-head"><h2>Réveillon</h2>${S.me?`<button class="link" id="nySwapBtn">${ic("undo",16)} Registrar troca</button>`:""}</div>
    <div class="card ny" style="--fc:${f.color}">
      <div class="ny-now" style="--fc:${f.color}">
        <div class="eyebrow">Réveillon ${nyLabel(cy)} · vez de</div>
        <div class="ny-fam"><i class="dot"></i>${esc(f.name)}</div>
        <div class="ny-st">${now}</div>
        ${sw?`<div class="muted">Por troca com a família ${esc(other(sw))}.</div>`:""}
      </div>
      <div class="ny-list">${rows.join("")}</div>
      ${swaps?`<div class="ny-swaps ${S.trocasAberto?"aberto":""}">
        <button class="ny-abre" id="nyTrocas" aria-expanded="${!!S.trocasAberto}" aria-controls="nyTrocasLista">Trocas registradas ${ic("right",16,2)}</button>
        <div class="ny-gaveta" id="nyTrocasLista"><div><div class="ny-trocas">${swaps}</div></div></div></div>`:""}
    </div>
    <div class="ny-regra ${S.regraAberta?"aberto":""}">
      <button class="ny-ajuda" id="nyRegra" aria-expanded="${!!S.regraAberta}" aria-controls="nyRegraTxt">${ic("info",16)}Como funciona a sequência${ic("right",16)}</button>
      <div class="ny-gaveta" id="nyRegraTxt"><div><p class="ny-seq"><span>Sequência:</span> ${seq} <span>recomeça.</span></p><p>Quem não vai perde a vez. Para ir fora da ordem, as famílias registram uma troca.</p></div></div>
    </div>
  </section>`;
}
function bindNewYear(v){
  /* gavetas: o estado fica em S para continuar aberto quando a tela se atualiza */
  [["#nyTrocas","trocasAberto"],["#nyRegra","regraAberta"],["#famRegra","limitesAberto"]].forEach(([id,k])=>{
    const b=$(id,v);if(b) b.onclick=()=>{S[k]=!S[k];b.setAttribute("aria-expanded",S[k]);b.parentElement.classList.toggle("aberto",S[k])};
  });
  const sb=$("#nySwapBtn",v);if(sb) sb.onclick=openSwap;
  $$("[data-unswap]",v).forEach(b=>armConfirm(b,"Confirmar",async()=>{
    try{await api("newyear/swaps/"+b.dataset.unswap,{method:"DELETE"});toast("Troca desfeita");await refresh()}catch(e){toast(e.message,"info")}
  }));
}
function openSwap(){
  const cy=curNY(),past=[],next=[];
  for(let y=cy-10;y<cy;y++)past.push(y);
  for(let y=cy;y<=cy+6;y++)next.push(y);
  const o=(y,sel)=>`<option value="${y}" ${y===sel?"selected":""}>${nyLabel(y)} · ${esc(fam(nyOwner(y)).name)}</option>`;
  const opt=sel=>(past.length?`<optgroup label="Já passaram">${past.map(y=>o(y,sel)).join("")}</optgroup>`:"")
    +`<optgroup label="Próximos">${next.map(y=>o(y,sel)).join("")}</optgroup>`;
  openSheet(`${sheetHead("Registrar troca do Réveillon")}
    <p class="muted" style="font-size:14px">As duas famílias trocam de ano entre si. É a única forma de uma família ir fora da ordem. Dá para usar Réveillons que já passaram, para registrar uma troca que já aconteceu.</p>
    <div class="form">
      <div id="swErr" class="err hidden"></div>
      <label class="field"><span>Réveillon</span><select id="swA">${opt(cy)}</select></label>
      <label class="field"><span>Troca com o Réveillon</span><select id="swB">${opt(cy+1)}</select></label>
      <div class="hol-note" id="swPrev"></div>
      <button class="btn full" id="swSave">${ic("check",18,2.2)}Registrar troca</button>
    </div>`);
  const prev=()=>{const a=+$("#swA").value,b=+$("#swB").value,oa=nyOwner(a),ob=nyOwner(b);
    $("#swSave").disabled=a===b||oa===ob;
    $("#swPrev").innerHTML=ic("star",18,2)+(a===b?"<span>Escolha dois anos diferentes.</span>":oa===ob?"<span>Esses dois anos já são da mesma família.</span>"
      :`<span>Com a troca, o Réveillon ${nyLabel(a)} fica com <b>${esc(fam(ob).name)}</b> e o ${nyLabel(b)} fica com <b>${esc(fam(oa).name)}</b>.</span>`)};
  $("#swA").onchange=prev;$("#swB").onchange=prev;prev();
  $("#swSave").onclick=async()=>{
    try{await api("newyear/swaps",{method:"POST",body:{a:+$("#swA").value,b:+$("#swB").value}});closeSheet();toast("Troca registrada");await refresh()}
    catch(e){$("#swErr").textContent=e.message;$("#swErr").classList.remove("hidden")}
  };
}
const yr=d=>d.getFullYear()!==new Date().getFullYear()?` ${d.getFullYear()}`:"";
const dm=s=>{const d=parse(s);return `${d.getDate()} ${MES[d.getMonth()]}${yr(d)}`};
const dmw=s=>{const d=parse(s);return `${SEM[d.getDay()]}, ${d.getDate()} ${MES[d.getMonth()]}${yr(d)}`};
const range=(a,b)=>{const A=parse(a),B=parse(b);return (A.getMonth()===B.getMonth()&&A.getFullYear()===B.getFullYear())?`${A.getDate()} – ${B.getDate()} ${MES[B.getMonth()]}${yr(B)}`:`${dm(a)} – ${dm(b)}`};
const plural=(n,s,p)=>`${n} ${n===1?s:(p||s+"s")}`;
const ROLE_NAME={admin:"Administrador",editor:"Editora"};
/* quem é quem: os registros antigos guardam só "Administrador" ou "Editor"; na tela aparece a pessoa.
   Se o nome do login for trocado em Ajustes, vale o nome novo. */
const PESSOA={admin:"José Guilherme",editor:"Regina"};
const nomeDe=n=>n==="Administrador"?PESSOA.admin:n==="Editor"?PESSOA.editor:n;
function comNomes(d){
  if(d.me) d.me.name=nomeDe(d.me.name);
  (d.accounts||[]).forEach(a=>a.name=nomeDe(a.name));
  [...d.bookings,...(d.expenses||[])].forEach(x=>{x.createdByName=nomeDe(x.createdByName);if(x.cancelledBy)x.cancelledBy=nomeDe(x.cancelledBy)});
  (d.newYear?.swaps||[]).forEach(s=>s.by=nomeDe(s.by));
  return d;
}
const fam=id=>S.config.families.find(f=>f.id===id)||{id,name:"Família removida",color:"#A0A8AD",members:[]};
const initials=s=>s.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase();
const isAdmin=()=>S.me?.role==="admin";
const canBook=()=>!!S.me;
const canSeeMoney=()=>true; /* financeiro aberto a qualquer um com o link (só leitura; ações continuam exigindo login) */
const statusOf=b=>{const t=today();return b.checkOut<=t?"past":b.checkIn<=t?"now":"future"};

function toast(msg,icon="check"){
  $$(".toast").forEach(x=>x.remove());
  const t=document.createElement("div");t.className="toast";t.innerHTML=ic(icon,18)+`<span>${esc(msg)}</span>`;
  document.body.appendChild(t);setTimeout(()=>t.remove(),2600);
}
/* confirmação em dois toques (no lugar de confirm()) */
function armConfirm(btn,label,fn){
  btn.onclick=()=>{
    if(btn.classList.contains("armed")) return fn();
    const old=btn.innerHTML;btn.classList.add("armed");btn.innerHTML=ic("trash",18)+label;
    setTimeout(()=>{if(btn.isConnected){btn.classList.remove("armed");btn.innerHTML=old}},4000);
  };
}

/* =========================================================
   API
   ========================================================= */
async function api(path,opts={}){
  const res=await fetch("/api/"+path,{method:opts.method||"GET",
    headers:{"content-type":"application/json",...(S.token?{authorization:"Bearer "+S.token}:{})},
    body:opts.body?JSON.stringify(opts.body):undefined});
  const data=await res.json().catch(()=>({error:res.status===429?"Muitos pedidos seguidos. Espere um minuto e tente de novo.":"Sem conexão. Verifique a internet e tente de novo."}));
  if(res.status===401&&path!=="login"){setToken(null);closeSheet();await refresh();throw new Error(data.error||"Sessão expirada. Entre de novo.")}
  if(!res.ok) throw new Error(data.error||"Algo deu errado.");
  return data;
}
function setToken(t){S.token=t;store.set("apto_token",t)}
async function load(){
  const d=comNomes(await api("state"));
  S.me=d.me;S.config=d.config;S.allBookings=d.bookings;S.bookings=d.bookings.filter(b=>!b.cancelled);S.accounts=d.accounts||[];S.newYear=d.newYear||null;S.expenses=d.expenses||[];S.expenseTypes=d.expenseTypes||[];
  if(S.token&&!S.me) setToken(null);
}
async function refresh(){try{await load();render()}catch(e){}}

/* =========================================================
   Estrutura geral
   ========================================================= */
const TABS=[["painel","grid","Painel"],["calendario","cal","Calendário"],["reservas","list","Reservas"],["financeiro","wallet","Financeiro"],["admin","sliders","Ajustes"]];
/* o item Financeiro do menu reúne duas telas: Saldo em conta (financeiro) e Despesas */
const SUBTELAS=[["financeiro","Saldo em conta"],["despesas","Despesas"]];
const abaDe=k=>k==="despesas"?"financeiro":k; /* qual item do menu fica marcado */
const finEscolha=()=>canSeeMoney()?`<div class="seg seg-fin" role="group" aria-label="Escolha o que ver no Financeiro">${SUBTELAS.map(([k,l])=>`<button class="${S.tab===k?"on":""}" aria-pressed="${S.tab===k}" data-sub="${k}">${l}</button>`).join("")}</div>`:"";
const irPara=k=>{S.tab=k;S.ajSujo=false;store.set("apto_tab",k);render();window.scrollTo({top:0})};
$("#brandMark").innerHTML=ic("logo",22,2);
function render(){
  const pronto=!!S.config; /* false até a agenda chegar: mostra o esqueleto da aba */
  if(S.tab==="admin"&&!(pronto?isAdmin():S.token)) S.tab="painel";
  if(S.tab==="financeiro"&&!canSeeMoney()) S.tab="despesas";
  $("#meBtn").disabled=!pronto&&!!S.token&&!S.falhou;
  $("#meBtn").innerHTML=$("#meBtn").disabled?`<span class="av sk"></span>${skT(3.5)}`:S.me?`<span class="av">${esc(initials(S.me.name))}</span><span>${esc(S.me.name.split(" ")[0])}</span>`:`${ic("login",18)}<span>Entrar</span>`;
  $("#roleLabel").textContent=S.me?`Olá, ${S.me.name}`:"Agenda das famílias";
  const tabs=TABS.filter(([k])=>(k!=="admin"||isAdmin()||(!pronto&&S.tab==="admin")));
  $("#tabs").innerHTML=tabs.map(([k,i,l])=>`<button data-tab="${k}" class="${abaDe(S.tab)===k?"on":""}">${ic(i,22)}<span>${l}</span></button>`).join("");
  $("#fab").innerHTML=ic("plus",20,2.2)+`<span>${S.tab==="despesas"?"Nova despesa":"Nova reserva"}</span>`;
  $("#fab").classList.toggle("hidden",!canBook()||S.tab==="admin");
  $("#view").setAttribute("aria-busy",String(!pronto&&!S.falhou));
  if(!pronto) return S.falhou?renderFalha($("#view")):renderEsqueleto($("#view"));
  ({painel:renderPainel,calendario:renderCalendario,reservas:renderReservas,despesas:renderDespesas,financeiro:renderFinanceiro,admin:renderAdmin})[S.tab]($("#view"));
}
$("#tabs").addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(b) irPara(b.dataset.tab)});
$("#view").addEventListener("click",e=>{const b=e.target.closest("[data-sub]");if(b&&b.dataset.sub!==S.tab) irPara(b.dataset.sub)});
$("#fab").onclick=()=>S.tab==="despesas"?openExpense():openBooking();
$("#meBtn").onclick=()=>S.me?openMe():openLogin();

/* ---------- esqueleto de carregamento ----------
   Usa as mesmas classes do conteúdo de verdade, para nada pular de lugar quando os dados chegam. */
const skT=w=>`<span><i class="sk sk-t" style="width:${w}em"></i></span>`; /* uma linha de texto */
const skB=(w,h,raio=8)=>`<i class="sk" style="width:${typeof w==="number"?w+"px":w};height:${h}px;border-radius:${raio}px"></i>`;
const skN=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const skHead=(w,lado=0)=>`<div class="sec-head"><h2>${skT(w)}</h2>${lado?`<span class="link">${skT(lado)}</span>`:""}</div>`;
const skBk=()=>`<div class="bk"><span class="bk-date sk"></span>
  <span class="bk-main"><span class="bk-fam"><i class="dot"></i>${skT(6)}</span><span class="bk-sub">${skT(11)}</span><span class="bk-sub">${skT(5)}</span></span>
  <span class="bk-side"><b>${skT(3.5)}</b>${skB(64,24,99)}</span></div>`;
const skDesp=()=>`<div class="bk"><span class="ex-ic sk"></span><span class="bk-main"><span class="bk-fam">${skT(8)}</span><span class="bk-sub">${skT(10)}</span></span><span class="bk-side"><b>${skT(4)}</b></span></div>`;
const skFeriado=()=>`<div class="fer-l"><b>${skT(1.2)}</b><span class="fer-n">${skT(12)}</span><span class="fer-q">${skT(4)}</span></div>`;
const skLista=(n,f)=>`<div class="list card">${skN(n,f)}</div>`;
const skChips=n=>`<div class="chips">${skN(n,()=>`<span class="chip">${skT(5)}</span>`)}</div>`;
const skTotal=dupla=>`<div><div class="eyebrow">${skT(7)}</div><div class="big">${skT(6)}</div><div class="muted">${skT(18)}${dupla?`<span class="sk-cel">${skT(9)}</span>`:""}</div></div>`;
const skPar=()=>`<div><span class="lbl">${skT(6)}</span><b>${skT(5)}</b></div>`;
const ESQUELETO={
  painel:()=>`<div class="painel">
    <section class="hero">
      <p class="hero-rot"><i class="dot"></i>${skT(13)}</p>
      <h2 class="hero-fam">${skT(3.2)}</h2>
      <p class="hero-quem">${skT(9)}</p>
      <div class="hero-dias">${skN(2,()=>`<div><b><i class="sk sk-t" style="width:.8em"></i></b>${skT(7)}</div>`)}</div>
      <ul class="hero-info"><li>${skT(12)}</li></ul>
      <span class="hero-btn">${skT(7)}</span>
    </section>
    <section class="sec sec-prox">${skHead(8)}${skLista(3,skBk)}<span class="ver-mais">${skT(16)}</span></section>
    <section class="sec">${skHead(5)}<div class="card ny">
      <div class="ny-now"><div class="eyebrow">${skT(14)}</div><div class="ny-fam">${skT(5)}</div><div class="ny-st">${skT(14)}</div></div>
      <div class="ny-list">${skN(7,()=>`<div class="ny-row"><span class="ny-year">${skT(6)}</span><span class="nm"><i class="dot"></i>${skT(6)}</span></div>`)}</div><div class="ny-swaps"><span class="ny-abre">${skT(9)}</span></div></div><div class="ny-regra"><span class="ny-ajuda">${skT(13)}</span></div></section>
    <section class="sec sec-menor">${skHead(6)}<div class="ftable folgada" style="--cols:3">${skN(6,()=>`<div class="n"><i class="dot"></i>${skT(5)}</div>${skN(3,()=>`<div class="c">${skT(1.6)}</div>`)}`)}</div><div class="ny-regra"><span class="ny-ajuda">${skT(14)}</span></div></section>
  </div>`,
  calendario:()=>{const d=new Date(),{y,m}=S.cal||{y:d.getFullYear(),m:d.getMonth()};
    const n=Math.ceil((new Date(y,m,1).getDay()+new Date(y,m+1,0).getDate())/7)*7;
    return `<div class="cal-top"><h2>${skT(8)}</h2>${skB(58,38,10)}${skB(38,38,10)}${skB(38,38,10)}</div>
    <div class="card cal"><div class="cal-dow">${skN(7,()=>`<div>${skT(2)}</div>`)}</div>
      <div class="cal-grid">${skN(n,()=>`<div class="day"><span class="n"><i class="sk" style="width:16px;height:16px;border-radius:50%"></i></span></div>`)}</div></div>
    <section class="sec">${skHead(9)}<div class="fer">${skN(2,skFeriado)}</div><span class="prox-fer">${skT(9)}</span></section>
    <section class="sec">${skHead(9)}<div class="painel"><div class="sec-prox">${skLista(2,skBk)}</div></div></section>`},
  reservas:()=>`<section class="sec filtros"><div class="seg">${skB("100%",34,9)}</div>${skChips(5)}</section>
    <div class="painel"><section class="sec sec-prox">${skHead(9,5)}${skLista(6,skBk)}</section></div>`,
  despesas:()=>`<div class="painel">
    <section class="hero"><div class="seg seg-fin">${skB("100%",34,9)}</div><p class="hero-rot"><i class="dot"></i>${skT(9)}</p><h2 class="hero-fam hero-valor" style="--n:9"><i class="sk sk-t" style="width:5em"></i></h2>
      <p class="hero-nota">${skT(18)}<span class="sk-cel">${skT(9)}</span></p>${skChips(3)}</section>
    <section class="gasto">${skN(4,()=>`<div class="gasto-g"><span class="lbl">${skT(6)}</span><b>${skT(5)}</b>${skB("100%",8,99)}</div>`)}</section>
    <section class="sec sec-menor">${skHead(7,5)}<div class="lanc">${skN(8,skDesp)}</div></section></div>`,
  financeiro:()=>`<div class="painel">
    <section class="hero"><div class="seg seg-fin">${skB("100%",34,9)}</div><p class="hero-rot"><i class="dot"></i>${skT(7)}</p><h2 class="hero-fam hero-valor" style="--n:9"><i class="sk sk-t" style="width:5em"></i></h2>
      <p class="hero-nota">${skT(18)}<span class="sk-cel">${skT(12)}</span></p>${skChips(3)}</section>
    <section class="sec"><div class="gasto saldo-de">${skN(3,i=>`<div class="gasto-g ${i?"":"larga"}"><span class="lbl">${skT(7)}</span><b>${skT(5)}</b></div>`)}</div><div class="ny-regra"><span class="ny-ajuda">${skT(10)}</span></div></section>
    <section class="sec sec-menor"><div class="sec-head"><h2>${skT(10)}</h2><b class="sec-valor">${skT(5)}</b></div>
      <div class="reservas-v"><p class="muted">${skT(11)}</p>${skB("100%",8,99)}<div class="fin-split">${skN(2,skPar)}</div></div><div class="ny-regra"><span class="ny-ajuda">${skT(9)}</span></div></section>
    <section class="sec sec-menor">${skHead(6)}<div class="list">${skN(5,()=>`<div class="frow"><div class="frow-top"><i class="dot"></i><span class="nm">${skT(6)}</span><span class="vl">${skT(5)}</span></div>${skB("100%",8,99)}<div class="frow-sub">${skT(9)}${skT(7)}</div></div>`)}</div></section>
    <section class="sec sec-menor">${skHead(11,6)}</section></div>`,
  admin:()=>`<div class="painel ajustes">
    <section class="hero"><p class="hero-rot"><i class="dot"></i>${skT(7)}</p><h2 class="hero-fam hero-valor" style="--n:5"><i class="sk sk-t" style="width:4em"></i></h2>
      <p class="hero-nota">${skT(10)}</p><span class="hero-btn">${skT(7)}</span></section>
    <div class="aj-lista">${skN(5,()=>`<div class="pen"><h2><span class="pen-abre">${skT(10)}<span class="muted">${skT(5)}</span></span></h2></div>`)}</div></div>`,
};
function renderEsqueleto(v){v.innerHTML=`<p class="so-leitor" role="status">Carregando…</p><div class="esqueleto" aria-hidden="true">${ESQUELETO[S.tab]()}</div>`}
function renderFalha(v){
  v.innerHTML=`<div class="card empty" style="margin-top:40px"><span class="ei">${ic("info",22)}</span>Não foi possível carregar a agenda.<button class="btn ghost sm" id="retryLoad">Tentar de novo</button></div>`;
  $("#retryLoad").onclick=iniciar;
}

/* ---------- item de reserva ---------- */
function bookingItem(b){
  const f=fam(b.familyId),d=parse(b.checkIn),st=statusOf(b);
  const money_=canSeeMoney();
  if(b.cancelled) return cancelledItem(b,f,d,money_);
  const pill=st==="now"?`<span class="pill acc">Hospedados</span>`:!money_?(st==="past"?`<span class="pill mute">Concluída</span>`:`<span class="pill mute">Agendada</span>`):b.paid?`<span class="pill ok">Pago</span>`:`<span class="pill warn">Pendente</span>`;
  return `<button class="bk ${st==="past"?"past":""}" style="--fc:${f.color}" data-open="${b.id}">
    <span class="bk-date"><b class="num">${d.getDate()}</b><small>${MES[d.getMonth()]}</small></span>
    <span class="bk-main">
      <span class="bk-fam"><i class="dot"></i><span>${esc(f.name)}</span></span>
      <span class="bk-sub">${range(b.checkIn,b.checkOut)} · ${plural(b.nights,"diária")}</span>
      <span class="bk-sub">${esc(b.responsible)}</span>
      ${(()=>{const hs=holBetween(b.checkIn,b.checkOut);return hs.length?`<span class="bk-hol">${ic("star",13,2)}<span>${esc(holNames(hs))}</span></span>`:""})()}
    </span>
    <span class="bk-side">${money_?`<b class="num">${moneyS(b.amount)}</b>`:""}${pill}</span>
  </button>`;
}
/* reserva cancelada com menos de 15 dias: fora do calendário, mas com cobrança */
function cancelledItem(b,f,d,money_){
  const pill=!money_?`<span class="pill bad">Cancelada</span>`:b.paid?`<span class="pill ok">Pago</span>`:`<span class="pill warn">Pendente</span>`;
  return `<button class="bk past cx" style="--fc:${f.color}" data-open="${b.id}">
    <span class="bk-date"><b class="num">${d.getDate()}</b><small>${MES[d.getMonth()]}</small></span>
    <span class="bk-main">
      <span class="bk-fam"><i class="dot"></i><span>${esc(f.name)}</span></span>
      <span class="bk-sub">${range(b.checkIn,b.checkOut)} · ${plural(b.nights,"diária")}</span>
      <span class="bk-cx">${ic("x",13,2.2)}Cancelada${money_?" · diárias cobradas":""}</span>
    </span>
    <span class="bk-side">${money_?`<b class="num">${moneyS(b.amount)}</b>`:""}${pill}</span>
  </button>`;
}
const listOf=(arr,emptyMsg,emptyIc="inbox")=>arr.length?`<div class="list card">${arr.map(bookingItem).join("")}</div>`:`<div class="card empty"><span class="ei">${ic(emptyIc,22)}</span>${emptyMsg}</div>`;
/* feriado em uma linha: o dia, o nome e quem está no apartamento; no Painel a lista passa por vários meses, então leva o mês */
function holidayLines(list,comMes){
  return list.map(x=>{
    const bs=bookingsOn(x.date),[nome,resto]=x.name.replace(")","").split(/, | \(/);
    const info=resto||(x.type==="nacional"?"":HOL_TYPE[x.type]); /* "Feriado nacional" o título já diz */
    const nyY=x.date.endsWith("-12-31")?+x.date.slice(0,4):x.date.endsWith("-01-01")?+x.date.slice(0,4)-1:null;
    const quem=(id,pre="")=>`<span style="--fc:${fam(id).color}"><i class="dot"></i>${pre}${esc(fam(id).name)}</span>`;
    return `<button class="fer-l ${comMes?"com-mes":""}" data-hday="${x.date}"><b class="num">${comMes?diaMes(x.date):+x.date.slice(8)}</b>
      <span class="fer-n">${esc(nome)}${info?` <small>${esc(info)}</small>`:""}</span>
      <span class="fer-q">${bs.length?bs.map(b=>quem(b.familyId)).join(""):nyY!==null&&NY().order.length?quem(nyOwner(nyY),"Vez: "):`<span class="livre">Livre</span>`}</span></button>`;
  }).join("");
}
function bindItems(root){$$("[data-hday]",root).forEach(b=>b.onclick=()=>openDay(b.dataset.hday));$$("[data-open]",root).forEach(b=>b.onclick=()=>openDetail(b.dataset.open))}

/* =========================================================
   Painel
   ========================================================= */
/* topo do painel: responde "quem está no apartamento agora?" */
const diaMes=s=>{const d=parse(s);return `${d.getDate()} ${MES[d.getMonth()]}`};
const heroBtn=`<button class="hero-btn">Ver detalhes ${ic("right",16)}</button>`;
const heroInfo=b=>`<ul class="hero-info">
      <li>${ic("cal",20)}<span>${diaMes(b.checkIn)} a ${diaMes(b.checkOut)} · ${plural(b.nights,"diária")}</span></li>
    </ul>`;
function heroOcupado(b,t){
  const f=fam(b.familyId),falta=nights(t,b.checkOut),la=nights(b.checkIn,t);
  return `<section class="hero" data-open="${b.id}" style="--fc:${f.color}">
    <p class="hero-rot"><i class="dot"></i>Família no apartamento agora</p>
    <h2 class="hero-fam">${esc(f.name)}</h2>
    <p class="hero-quem">Quem está lá: <b>${esc(b.responsible)}</b></p>
    <div class="hero-dias">
      <div><b>${falta}</b><span>${falta===1?"dia":"dias"} para a saída</span></div>
      <div>${la?`<b>${la}</b><span>${la===1?"dia":"dias"} no apartamento</span>`:`<b>Hoje</b><span>foi a chegada</span>`}</div>
    </div>
    ${heroInfo(b)}
    ${heroBtn}
  </section>`;
}
function heroLivre(b,t){
  if(!b) return `<section class="hero" style="--fc:var(--accent)">
    <p class="hero-rot"><i class="dot"></i>No apartamento agora</p>
    <h2 class="hero-fam">Ninguém</h2>
    <p class="hero-quem">Nenhuma estadia marcada.${canBook()?" Toque em Nova reserva para agendar.":""}</p>
  </section>`;
  const f=fam(b.familyId),falta=nights(t,b.checkIn);
  return `<section class="hero" data-open="${b.id}" style="--fc:var(--accent)">
    <p class="hero-rot"><i class="dot"></i>No apartamento agora</p>
    <h2 class="hero-fam">Ninguém</h2>
    <p class="hero-quem">Próxima estadia: <b>${esc(b.responsible)}</b>, família ${esc(f.name)}</p>
    <div class="hero-dias"><div><b>${falta}</b><span>${falta===1?"dia":"dias"} para a chegada</span></div></div>
    ${heroInfo(b)}
    ${heroBtn}
  </section>`;
}
/* regras de marcação: um número e poucas palavras por regra; 0 nos Ajustes significa sem limite */
function regrasMarcacao(){
  const L=limits(),dias=S.config.maxNightsCommon??10,pico=S.config.maxNightsPeak??6,ano=maxDaysYear();
  const ate=(n,un="")=>n>0?`até ${n}${un}`:"sem limite";
  const regra=(num,titulo,texto)=>`<li><b class="reg-n num">${num}</b><div><strong>${titulo}</strong><span>${texto}</span></div></li>`;
  return `<ul class="regras">
    ${regra(L.total||"∞","reservas futuras por família",`Tempo comum: ${ate(L.common)}. Feriado: ${ate(L.hol)}. A vaga volta quando a estadia termina.`)}
    ${regra(dias||"∞","diárias por estadia",`Janeiro e julho: ${ate(pico)}.`)}
    ${ano>0?regra(ano,"dias por ano para cada família","Recomeça do zero em janeiro."):""}
    ${regra(ic("star",16,2),"Réveillon é da família da vez",`Fora do limite de reservas. Estadia: ${ate(dias," diárias")}.`)}
  </ul>`;
}
/* anos da tabela "Por família": na última semana de dezembro o ano já conta como encerrado;
   o ano seguinte só entra quando houver alguma reserva nele */
function anosPorFamilia(){
  const y=+addDays(today(),7).slice(0,4);
  return S.bookings.some(b=>nightsInYear(b.checkIn,b.checkOut,y+1)>0)?[y,y+1]:[y];
}
function renderPainel(v){
  const t=today();
  const agora=S.bookings.filter(b=>statusOf(b)==="now");
  const prox=S.bookings.filter(b=>b.checkIn>t);
  const topo=agora.length?agora.map(b=>heroOcupado(b,t)).join(""):heroLivre(prox[0],t);
  const anos=anosPorFamilia();
  const rows=S.config.families.map(f=>{
    const bs=S.bookings.filter(b=>b.familyId===f.id),o=openOf(f.id),L=limits();
    const q=(n,lim)=>`<div class="c num ${lim>0&&n>=lim?"full":""}">${quotaTxt(n,lim)}</div>`;
    return `<div class="n" style="--fc:${f.color}"><i class="dot"></i><span>${esc(f.name)}</span></div>
      <div class="c num">${bs.length}</div>${q(o.all.length,L.total)}${anos.map(y=>q(daysUsed(f.id,y),maxDaysYear())).join("")}`;
  }).join("");

  v.innerHTML=`<div class="painel">
    ${topo}
    <section class="sec sec-prox">
      <div class="sec-head"><h2>Próximas estadias</h2></div>
      ${listOf(prox.slice(0,3),"Nenhuma estadia futura marcada.","cal")}
      ${prox.length>3?`<button class="ver-mais" id="maisEstadias">Para ver mais, abra a tela de Reservas ${ic("right",16)}</button>`:""}
    </section>
    ${newYearSection()}
    <section class="sec sec-menor">
      <div class="sec-head"><h2>Por família</h2></div>
      <div class="ftable ${anos.length<2?"folgada":""}" style="--cols:${2+anos.length}">
        <div class="h n">Família</div><div class="h c">Reservas no total</div><div class="h c">Reservas futuras</div>${anos.map(y=>`<div class="h c">Dias em ${y}</div>`).join("")}
        ${rows}
      </div>
      <div class="ny-regra ${S.limitesAberto?"aberto":""}">
        <button class="ny-ajuda" id="famRegra" aria-expanded="${!!S.limitesAberto}" aria-controls="famRegraTxt">${ic("info",16)}Como funcionam as marcações${ic("right",16)}</button>
        <div class="ny-gaveta" id="famRegraTxt"><div>${regrasMarcacao()}</div></div>
      </div>
    </section>
  </div>`;
  bindNewYear(v);
  const mais=$("#maisEstadias",v);if(mais) mais.onclick=()=>{S.listFilter="proximas";S.famFilter=null;irPara("reservas")};
  bindItems(v);
}

/* =========================================================
   Calendário
   ========================================================= */
/* em que linha cada reserva fica na semana: a mesma do primeiro ao último dia (o da saída conta),
   para a barra não pular quando uma família sai e outra chega no mesmo dia */
function linhasDaSemana(ini){
  const fim=addDays(ini,6),livre=[],linha={};
  S.bookings.filter(b=>b.checkIn<=fim&&b.checkOut>=ini).sort((a,b)=>a.checkIn.localeCompare(b.checkIn)||a.checkOut.localeCompare(b.checkOut)).forEach(b=>{
    let n=livre.findIndex(ate=>ate<b.checkIn);if(n<0)n=livre.length;
    livre[n]=b.checkOut;linha[b.id]=n});
  return linha;
}
function renderCalendario(v){
  if(!S.cal){const d=new Date();S.cal={y:d.getFullYear(),m:d.getMonth()}}
  const{y,m}=S.cal,first=new Date(y,m,1),t=today();
  const start=new Date(first);start.setDate(1-first.getDay());
  const cellsN=Math.ceil((first.getDay()+new Date(y,m+1,0).getDate())/7)*7;
  const title=first.toLocaleDateString("pt-BR",{month:"long"});
  const mStart=ymd(first),mEnd=ymd(new Date(y,m+1,1));
  let cells="",linha={};
  for(let i=0;i<cellsN;i++){
    const d=new Date(start);d.setDate(start.getDate()+i);
    const s=ymd(d),inM=d.getMonth()===m,dow=d.getDay();
    if(dow===0) linha=linhasDaSemana(s);
    const stays=bookingsOn(s),hs=holOn(s);
    /* dia da saída: prolongamento pontilhado na cor da família (sai nesse dia, a diária não conta) */
    const outs=S.bookings.filter(b=>b.checkOut===s),items=[...outs.map(b=>({b,out:true})),...stays.map(b=>({b,out:false}))];
    const naLinha=[0,1].map(n=>items.find(x=>linha[x.b.id]===n)),extra=items.length-naLinha.filter(Boolean).length;
    const bars=(naLinha[1]?naLinha:naLinha.slice(0,1)).map((x,n)=>{
      if(!x) return n===0&&naLinha[1]?`<div class="bar vazia"></div>`:""; /* guarda o lugar da linha de cima */
      const{b,out}=x;
      const f=fam(b.familyId);
      if(out){const isS=dow===0;
        return `<div class="bar out ${isS?"s":""}" style="--fc:${f.color}" title="Saída de ${esc(f.name)}"><span>${isS?esc(f.name.split(" ")[0])+" · ":""}saída</span></div>`}
      /* última diária sem fim arredondado: continua no pontilhado do dia da saída (exceto no sábado, fim da linha) */
      const isS=b.checkIn===s||dow===0, isE=dow===6;
      return `<div class="bar ${isS?"s":""} ${isE?"e":""}" style="--fc:${f.color}">${isS?esc(f.name.split(" ")[0]):"&nbsp;"}</div>`;
    }).join("")+(extra>0?`<div class="more">+${extra}</div>`:"");
    const hol=hs.length&&inM?`<span class="hname">${esc(hs[0].short)}</span>`:"";
    cells+=`<button class="day ${inM?"":"out"} ${s<t?"past":""} ${s===t?"today":""} ${hs.length&&inM?"hol":""}" data-day="${s}" aria-label="${dmw(s)}${hs.length?" · "+esc(hs[0].name):""}"><span class="n num">${d.getDate()}</span>${bars}${hol}</button>`;
  }
  const hm=holidaysOfYear(y).filter(x=>x.date>=mStart&&x.date<mEnd);
  const monthBk=S.bookings.filter(b=>b.checkIn<mEnd&&b.checkOut>mStart);
  /* as que já passaram e estão pagas ficam reduzidas, abaixo das que ainda pedem atenção */
  const quitada=b=>b.paid&&statusOf(b)==="past",feitas=monthBk.filter(quitada),abertas=monthBk.filter(b=>!quitada(b));
  v.innerHTML=`
    <div class="cal-top">
      <h2>${title[0].toUpperCase()+title.slice(1)} <span style="color:var(--ink-3);font-weight:600">${y}</span></h2>
      <button class="btn-text" id="todayM">Hoje</button>
      <button class="ibtn" id="prevM" aria-label="Mês anterior">${ic("left",18)}</button>
      <button class="ibtn" id="nextM" aria-label="Próximo mês">${ic("right",18)}</button>
    </div>
    <div class="card cal">
      <div class="cal-dow">${SEM.map(d=>`<div>${d}</div>`).join("")}</div>
      <div class="cal-grid">${cells}</div>
    </div>
    <section class="sec">
      ${hm.length?`<div class="sec-head"><h2>Feriados em ${title}</h2></div>
      <div class="fer">${holidayLines(hm)}</div>`:""}
      <button class="prox-fer" id="proxFer" aria-haspopup="dialog">Próximos feriados ${ic("right",16)}</button>
    </section>
    <section class="sec">
      <div class="sec-head"><h2>Reservas em ${title}</h2><span class="muted">${plural(monthBk.length,"reserva")}</span></div>
      ${abertas.length||!feitas.length?`<div class="painel"><div class="sec-prox">${listOf(abertas,"Nenhuma reserva neste mês.","cal")}</div></div>`:""}
      ${feitas.length?`<div class="feitas">${abertas.length?`<p class="muted">Já passaram</p>`:""}<div class="fer">${feitas.map(b=>resLine(b)).join("")}</div></div>`:""}
    </section>`;
  $("#proxFer").onclick=openProxFeriados;
  $("#prevM").onclick=()=>{S.cal.m--;if(S.cal.m<0){S.cal.m=11;S.cal.y--}render()};
  $("#nextM").onclick=()=>{S.cal.m++;if(S.cal.m>11){S.cal.m=0;S.cal.y++}render()};
  $("#todayM").onclick=()=>{S.cal=null;render()};
  $$("[data-day]",v).forEach(b=>b.onclick=()=>openDay(b.dataset.day));
  bindItems(v);
}
/* os próximos feriados a partir de hoje, seja qual for o mês aberto no calendário */
function openProxFeriados(){
  const t=today();
  openSheet(`${sheetHead("Próximos feriados")}<div class="fer">${holidayLines(holBetween(t,addDays(t,400)).slice(0,4),true)}</div>`);
  bindItems($(".sheet"));
}
function openDay(s){
  const stays=bookingsOn(s),hs=holOn(s);
  const out=S.bookings.filter(b=>b.checkOut===s);
  const t=dmw(s);
  openSheet(`${sheetHead(t[0].toUpperCase()+t.slice(1))}
    ${hs.map(x=>`<div class="hol-note">${ic("star",18,2)}<span>${esc(x.name)} · ${HOL_TYPE[x.type]}</span></div>`).join("")}
    ${stays.length?`<div class="list card">${stays.map(bookingItem).join("")}</div>`:`<div class="card empty"><span class="ei">${ic("bed",22)}</span>Apartamento livre nesta noite.</div>`}
    ${out.length?`<p class="muted">Saída neste dia: ${out.map(b=>esc(fam(b.familyId).name)).join(", ")}</p>`:""}
    ${canBook()&&s>=today()?(stays.length&&!S.config.allowOverlap
      ?`<p class="muted" style="display:flex;gap:6px;align-items:flex-start">${ic("info",16)}<span>Esta noite já está ocupada, então não dá para marcar a partir deste dia.</span></p>
        <button class="btn ghost full" id="bookOther">${ic("plus",18,2.2)}Escolher outro dia</button>`
      :`<button class="btn full" id="bookDay">${ic("plus",18,2.2)}Reservar a partir deste dia</button>`):""}`);
  const bd=$("#bookDay");if(bd) bd.onclick=()=>openBooking(null,s);
  const bo=$("#bookOther");if(bo) bo.onclick=()=>openBooking(null);
  bindItems($(".sheet"));
}

/* =========================================================
   Reservas
   ========================================================= */
function renderReservas(v){
  const t=today();let list=S.allBookings.slice();
  if(S.listFilter==="pendentes"&&!canSeeMoney()) S.listFilter="proximas";
  if(S.listFilter==="proximas") list=list.filter(b=>!b.cancelled&&b.checkOut>t);
  if(S.listFilter==="passadas") list=list.filter(b=>!b.cancelled&&b.checkOut<=t).reverse();
  if(S.listFilter==="pendentes") list=list.filter(b=>!b.paid);
  if(S.famFilter) list=list.filter(b=>b.familyId===S.famFilter);
  const prox=S.listFilter==="proximas"; /* mesmo visual das "Próximas estadias" do Painel */
  v.innerHTML=`
    <section class="sec filtros">
      <div class="seg" role="tablist">${[["proximas","Próximas"],["passadas","Passadas"],["pendentes","Pendentes"],["todas","Todas"]].filter(([k])=>k!=="pendentes"||canSeeMoney()).map(([k,l])=>`<button class="${S.listFilter===k?"on":""}" data-lf="${k}">${l}</button>`).join("")}</div>
      <div class="chips">
        <button class="chip ${!S.famFilter?"on":""}" data-ff="">Todas as famílias</button>
        ${S.config.families.map(f=>`<button class="chip fam ${S.famFilter===f.id?"on":""}" style="--fc:${f.color}" data-ff="${f.id}"><i class="dot"></i>${esc(f.name)}</button>`).join("")}
      </div>
    </section>
    ${prox?`<div class="painel">`:""}<section class="sec ${prox?"sec-prox":""}">
      <div class="sec-head"><h2>${{proximas:"Próximas reservas",passadas:"Reservas passadas",pendentes:"Pagamento pendente",todas:"Todas as reservas"}[S.listFilter]}</h2><span class="muted">${plural(list.length,"reserva")}</span></div>
      ${listOf(list,"Nenhuma reserva com esse filtro.")}
    </section>${prox?"</div>":""}`;
  $$("[data-lf]",v).forEach(b=>b.onclick=()=>{S.listFilter=b.dataset.lf;render()});
  $$("[data-ff]",v).forEach(b=>b.onclick=()=>{S.famFilter=b.dataset.ff||null;render()});
  bindItems(v);
}

/* =========================================================
   Financeiro
   ========================================================= */
/* linha discreta que abre uma informação; "chave" guarda em S se está aberta, para sobreviver à atualização da tela */
const ajuda=(chave,titulo,texto)=>`<div class="ny-regra ${S[chave]?"aberto":""}">
      <button class="ny-ajuda" data-ajuda="${chave}" aria-expanded="${!!S[chave]}" aria-controls="aj-${chave}">${ic("info",16)}${titulo}${ic("right",16)}</button>
      <div class="ny-gaveta" id="aj-${chave}"><div><p>${texto}</p></div></div>
    </div>`;
function bindAjuda(v){$$("[data-ajuda]",v).forEach(b=>b.onclick=()=>{const k=b.dataset.ajuda;S[k]=!S[k];b.setAttribute("aria-expanded",S[k]);b.closest(".ny-regra,.pen").classList.toggle("aberto",S[k])})}
/* reserva em uma linha só, como os feriados do mês no Calendário; o toque abre a reserva */
const resLine=(b,comAno)=>`<button class="fer-l pen-l" style="--fc:${fam(b.familyId).color}" data-open="${b.id}"><b class="num">${diaMes(b.checkIn)}</b>
      <span class="fer-n"><i class="dot"></i>${esc(fam(b.familyId).name)} <small>${comAno?b.checkIn.slice(0,4)+" · ":""}${plural(b.nights,"diária")}${b.cancelled?" · cancelada":""}${b.paid?" · pago":""}</small></span>
      <span class="fer-q num">${money(b.amount)}</span></button>`;
/* anos do filtro, do mais recente ao mais antigo; os mesmos no Financeiro e nas Despesas */
const anosFiltro=()=>[...new Set([...S.allBookings.map(b=>b.checkIn.slice(0,4)),...(S.expenses||[]).map(e=>e.date.slice(0,4))])].sort().reverse();
function renderFinanceiro(v){
  const years=anosFiltro();
  const bs=S.finYear==="todos"?S.allBookings:S.allBookings.filter(b=>b.checkIn.startsWith(S.finYear));
  const ex=S.finYear==="todos"?(S.expenses||[]):(S.expenses||[]).filter(e=>e.date.startsWith(S.finYear));
  const total=bs.reduce((s,b)=>s+b.amount,0),pago=bs.filter(b=>b.paid).reduce((s,b)=>s+b.amount,0);
  const todos=S.finYear==="todos",ant=todos?saldoAnterior():0;
  const desp=ex.reduce((s,e)=>s+e.amount,0),saldo=ant+pago-desp,previsto=ant+total-desp;
  const pend=bs.filter(b=>!b.paid);
  const pct=total?Math.round(pago/total*100):0;
  const bloco=(cor,icone,nome,valor,cls="")=>`<div class="gasto-g ${cls}" style="--fc:var(${cor})"><span class="lbl">${ic(icone,16)}${nome}</span><b class="num">${valor}</b></div>`;
  /* a cor da tela segue o saldo do filtro escolhido: verde se positivo, vermelho se negativo */
  v.innerHTML=`<div class="painel" style="--fc:var(${saldo<0?"--bad":"--ok"})">
    <section class="hero">
      ${finEscolha()}
      <p class="hero-rot"><i class="dot"></i>Saldo atual</p>
      ${heroValor(saldo)}
      <p class="hero-nota">${todos?"Saldo dos anos anteriores mais o recebido das reservas, menos as despesas":"Recebido das reservas menos as despesas"}</p>
      <div class="chips">${["todos",...years].map(y=>`<button class="chip ${S.finYear===y?"on":""}" data-fy="${y}">${y==="todos"?"Todos os anos":y}</button>`).join("")}</div>
    </section>
    <section class="sec">
      <div class="gasto saldo-de">
        ${todos?bloco("--ink-3","inbox","Saldo dos anos anteriores",money(ant),"larga"):""}
        ${bloco("--ok","wallet","Recebido",money(pago))}
        ${bloco("--bad","receipt","Despesas","− "+money(desp))}
      </div>
      ${ajuda("previstoAberto","Saldo previsto",`Saldo previsto, se todas as reservas forem pagas: <b class="num">${money(previsto)}</b>`)}
    </section>
    <section class="sec sec-menor">
      <div class="sec-head"><h2>Valor total das reservas</h2><b class="num sec-valor">${money(total)}</b></div>
      <div class="reservas-v">
        <p class="muted">${plural(bs.length,"reserva")} · ${plural(bs.reduce((s,b)=>s+b.nights,0),"diária")}</p>
        <div class="prog" title="${pct}% recebido"><i style="width:${pct}%"></i></div>
        <div class="fin-split">
          <div><span class="lbl"><i style="background:var(--ok)"></i>Recebido</span><b class="num" style="color:var(--ok)">${money(pago)}</b></div>
          <div><span class="lbl"><i style="background:var(--line)"></i>A receber</span><b class="num" style="color:${total-pago?"var(--warn)":"var(--ink-3)"}">${money(total-pago)}</b></div>
        </div>
      </div>
      ${ajuda("diariaAberta","Diária atual",`Diária atual: <b class="num">${money(S.config.dailyRate)}</b> por dia, por reserva`)}
    </section>
    <section class="sec sec-menor">
      <div class="sec-head"><h2>Por família</h2></div>
      <div class="list">${S.config.families.map(f=>{
        const x=bs.filter(b=>b.familyId===f.id),t=x.reduce((s,b)=>s+b.amount,0),p=x.filter(b=>b.paid).reduce((s,b)=>s+b.amount,0);
        return `<div class="frow" style="--fc:${f.color}">
          <div class="frow-top"><i class="dot"></i><span class="nm">${esc(f.name)}</span><span class="vl num">${money(t)}</span></div>
          <div class="prog"><i style="width:${t?Math.round(p/t*100):0}%"></i></div>
          <div class="frow-sub"><span>${plural(x.length,"reserva")} · ${plural(x.reduce((s,b)=>s+b.nights,0),"diária")}</span><span class="num">${t-p?`Pendente ${money(t-p)}`:t?"Tudo pago":"Sem reservas"}</span></div>
        </div>`}).join("")}</div>
    </section>
    <section class="sec sec-menor">
      ${pend.length?`<div class="pen ${S.pendAberto?"aberto":""}">
        <h2><button class="pen-abre" data-ajuda="pendAberto" aria-expanded="${!!S.pendAberto}" aria-controls="aj-pendAberto">Pagamentos pendentes<span class="muted">${plural(pend.length,"reserva")}</span>${ic("right",16,2)}</button></h2>
        <div class="ny-gaveta" id="aj-pendAberto"><div><div class="fer">${pend.map(b=>resLine(b,todos)).join("")}</div></div></div>
      </div>`:`<div class="sec-head"><h2>Pagamentos pendentes</h2><span class="muted">Tudo pago</span></div>`}
    </section></div>`;
  bindAjuda(v);
  $$("[data-fy]",v).forEach(b=>b.onclick=()=>{S.finYear=b.dataset.fy;render()});
  bindItems(v);
}

/* =========================================================
   Despesas (visível para todos; admin e editor cadastram)
   ========================================================= */
function expItem(e){
  const t=expType(e.typeId);
  return `<button class="bk ex" data-exp="${e.id}">
    <span class="ex-ic">${ic(t?.icon||e.icon||"tag",22)}</span>
    <span class="bk-main">
      <span class="bk-fam"><span>${esc(e.typeName)}</span></span>
      <span class="bk-sub">${dmw(e.date)}${e.notes?" · "+esc(e.notes):""}</span>
    </span>
    <span class="bk-side"><b class="num">${money(e.amount)}</b></span>
  </button>`;
}
/* valor em destaque no topo: a letra encolhe conforme o número de algarismos, para caber sempre em uma linha */
function heroValor(n){const[cifra,abs]=money(Math.abs(n)).split(/\s/),num=(n<0?"−":"")+abs;return `<h2 class="hero-fam hero-valor num" style="--n:${num.length}"><small>${cifra}</small> ${num}</h2>`}
function renderDespesas(v){
  S.expYear=S.expYear||"todos";
  const all=S.expenses||[],years=anosFiltro();
  const ex=S.expYear==="todos"?all:all.filter(e=>e.date.startsWith(S.expYear));
  const total=ex.reduce((s,e)=>s+e.amount,0);
  const byGroup=EXP_GROUPS.map(g=>[g,ex.filter(e=>(expType(e.typeId)?.group||"Outros")===g).reduce((s,e)=>s+e.amount,0)]);
  const GI={Serviços:"hammer",Compras:"cart",Contas:"receipt",Outros:"tag"};
  v.innerHTML=`<div class="painel" style="--fc:var(--bad)">
    <section class="hero">
      ${finEscolha()}
      <p class="hero-rot"><i class="dot"></i>Total de despesas</p>
      ${heroValor(total)}
      <p class="hero-nota">${plural(ex.length,"despesa")} com reparos, compras e contas do apartamento</p>
      <div class="chips">${["todos",...years].map(y=>`<button class="chip ${S.expYear===y?"on":""}" data-ey="${y}">${y==="todos"?"Todos os anos":y}</button>`).join("")}</div>
    </section>
    <section class="gasto">${byGroup.map(([g,s])=>`<div class="gasto-g ${s?"":"zero"}">
      <span class="lbl">${ic(GI[g],16)}${g}</span><b class="num">${money(s)}</b>
      <span class="gasto-b" aria-hidden="true"><i style="width:${total?s/total*100:0}%"></i></span></div>`).join("")}</section>
    <section class="sec sec-menor">
      <div class="sec-head"><h2>Lançamentos</h2><span class="muted">${plural(ex.length,"despesa")}</span></div>
      ${ex.length?`<div class="lanc">${ex.map(expItem).join("")}</div>`
        :`<div class="card empty"><span class="ei">${ic("receipt",22)}</span>Nenhuma despesa registrada.${S.me?"<br>Toque em Nova despesa para lançar a primeira.":""}</div>`}
    </section></div>`;
  $$("[data-ey]",v).forEach(b=>b.onclick=()=>{S.expYear=b.dataset.ey;render()});
  $$("[data-exp]",v).forEach(b=>b.onclick=()=>openExpenseDetail(b.dataset.exp));
}
function openExpenseDetail(id){
  const e=(S.expenses||[]).find(x=>x.id===id);if(!e)return;
  const t=expType(e.typeId);
  const row=(k,val)=>val?`<div><dt>${k}</dt><dd>${val}</dd></div>`:"";
  openSheet(`${sheetHead(`<span class="sheet-fam"><span class="ex-ic sm">${ic(t?.icon||e.icon||"tag",18)}</span>${esc(e.typeName)}</span>`)}
    <dl class="dl">
      ${row("Valor",`<span class="num">${money(e.amount)}</span>`)}
      ${row("Data",dmw(e.date))}
      ${row("Categoria",esc(t?.group||"Outros"))}
      ${row("Observação",esc(e.notes))}
      ${row("Lançada por",esc(e.createdByName))}
    </dl>
    ${S.me?`<div class="actions"><button class="btn ghost" id="eEdit">${ic("edit",18)}Editar</button><button class="btn danger" id="eDel">${ic("trash",18)}Excluir</button></div>`:""}`);
  if($("#eEdit")) $("#eEdit").onclick=()=>openExpense(e);
  if($("#eDel")) armConfirm($("#eDel"),"Confirmar",async()=>{
    try{await api("expenses/"+e.id,{method:"DELETE"});closeSheet();toast("Despesa excluída");await refresh()}catch(err){toast(err.message,"info")}
  });
}
function parseMoney(s){s=String(s||"").trim().replace(/[^\d.,]/g,"");if(s.includes(","))s=s.replace(/\./g,"").replace(",",".");const n=parseFloat(s);return isFinite(n)?Math.round(n*100)/100:NaN}
function openExpense(e=null){
  const d=e?{...e}:{typeId:"",date:today(),amount:"",notes:""};
  let typeId=d.typeId;
  openSheet(`${sheetHead(e?"Editar despesa":"Nova despesa")}
    <div class="form">
      <div id="exErr" class="err hidden"></div>
      <div class="field" id="fxType"><span>Tipo de despesa</span>
        <button type="button" class="type-btn" id="exTypeBtn"></button>
        <div class="type-panel hidden" id="exTypePanel">
          <input id="exTypeSearch" placeholder="Buscar tipo (ex.: micro-ondas)" autocomplete="off">
          <div id="exTypeList"></div>
          <div class="box hidden" id="exNewType">
            <h4>${ic("plus",18)}Criar tipo de despesa</h4>
            <label class="field"><span>Nome</span><input id="ntName" placeholder="Ex.: Inseticida" maxlength="40"></label>
            <label class="field"><span>Categoria</span><select id="ntGroup">${EXP_GROUPS.map(g=>`<option ${g==="Compras"?"selected":""}>${g}</option>`).join("")}</select></label>
            <div class="field"><span>Ícone</span><div class="icon-pick" id="ntIcons">${EXP_ICONS.map((k,i)=>`<button type="button" data-nti="${k}" class="${k==="tag"?"on":""}" aria-label="${k}">${ic(k,18)}</button>`).join("")}</div></div>
            <div class="actions"><button type="button" class="btn ghost" id="ntCancel">Cancelar</button><button type="button" class="btn" id="ntSave">Criar tipo</button></div>
          </div>
        </div>
      </div>
      <div class="row2">
        <label class="field" id="fxDate"><span>Data</span><input type="date" id="exDate" value="${d.date}"></label>
        <label class="field" id="fxAmt"><span>Valor</span><div class="money-in"><span>R$</span><input id="exAmount" inputmode="decimal" placeholder="0,00" value="${d.amount!==""?String(d.amount).replace(".",","):""}"></div></label>
      </div>
      <label class="field"><span>Observação <span style="color:var(--ink-3);font-weight:500">(opcional)</span></span><input id="exNotes" maxlength="300" placeholder="Ex.: troca do filtro, 2 aparelhos" value="${esc(d.notes)}"></label>
      <button class="btn full" id="exSave">${e?"Salvar alterações":"Lançar despesa"}</button>
    </div>`);
  const drawTypeBtn=()=>{const t=expType(typeId)||(e&&e.typeId===typeId?{name:e.typeName,icon:e.icon,group:""}:null);
    $("#exTypeBtn").innerHTML=t?`<span class="ex-ic sm">${ic(t.icon||"tag",18)}</span><span style="flex:1;text-align:left">${esc(t.name)}</span><span class="muted">Trocar</span>`
      :`<span class="ex-ic sm">${ic("tag",18)}</span><span style="flex:1;text-align:left;color:var(--ink-3)">Escolha o tipo</span>${ic("right",16)}`};
  const drawTypes=()=>{const q=$("#exTypeSearch").value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
    const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
    const list=expTypes().filter(t=>!q||norm(t.name).includes(q));
    $("#exTypeList").innerHTML=EXP_GROUPS.map(g=>{const ts=list.filter(t=>t.group===g);return ts.length?`<div class="type-group">${g}</div><div class="type-grid">${ts.map(t=>`<button type="button" class="type-tile ${t.id===typeId?"on":""}" data-tid="${t.id}">${ic(t.icon,22)}<span>${esc(t.name)}</span></button>`).join("")}</div>`:""}).join("")
      +`<div class="type-grid" style="margin-top:8px"><button type="button" class="type-tile new" id="exNewBtn">${ic("plus",22)}<span>Criar novo tipo</span></button></div>`
      +(list.length?"":`<p class="muted" style="text-align:center;padding:6px 0">Nenhum tipo encontrado. Crie um novo.</p>`);
    $$("[data-tid]").forEach(b=>b.onclick=()=>{typeId=b.dataset.tid;$("#fxType").classList.remove("invalid");$("#exTypePanel").classList.add("hidden");drawTypeBtn()});
    $("#exNewBtn").onclick=()=>{$("#exNewType").classList.remove("hidden");$("#ntName").value=$("#exTypeSearch").value.trim();$("#ntName").focus()};
  };
  $("#exTypeBtn").onclick=()=>{$("#exTypePanel").classList.toggle("hidden");drawTypes()};
  $("#exTypeSearch").oninput=drawTypes;
  let ntIcon="tag";
  $$("[data-nti]").forEach(b=>b.onclick=()=>{ntIcon=b.dataset.nti;$$("[data-nti]").forEach(x=>x.classList.toggle("on",x===b))});
  $("#ntCancel").onclick=()=>$("#exNewType").classList.add("hidden");
  $("#ntSave").onclick=async()=>{
    try{const t=await api("expense-types",{method:"POST",body:{name:$("#ntName").value,group:$("#ntGroup").value,icon:ntIcon}});
      S.expenseTypes=[...(S.expenseTypes||[]),t];typeId=t.id;$("#exNewType").classList.add("hidden");$("#exTypePanel").classList.add("hidden");
      $("#fxType").classList.remove("invalid");drawTypeBtn();toast("Tipo criado")}
    catch(err){$("#exErr").textContent=err.message;$("#exErr").classList.remove("hidden")}
  };
  $("#exDate").onchange=()=>$("#fxDate").classList.remove("invalid");
  $("#exAmount").oninput=()=>$("#fxAmt").classList.remove("invalid");
  drawTypeBtn();if(!typeId){$("#exTypePanel").classList.remove("hidden");drawTypes()}
  $("#exSave").onclick=async()=>{
    const btn=$("#exSave");btn.disabled=true;$("#exErr").classList.add("hidden");$$(".field.invalid").forEach(x=>x.classList.remove("invalid"));
    const t=expType(typeId)||(e&&e.typeId===typeId?{id:e.typeId,name:e.typeName,icon:e.icon}:null),amount=parseMoney($("#exAmount").value);
    const miss=[];
    if(!t){miss.push("tipo");$("#fxType").classList.add("invalid")}
    if(!$("#exDate").value){miss.push("data");$("#fxDate").classList.add("invalid")}
    if(!(amount>0)){miss.push("valor");$("#fxAmt").classList.add("invalid")}
    try{
      if(miss.length) throw new Error(`Preencha: ${miss.join(", ")}.`);
      const body={typeId:t.id,typeName:t.name,icon:t.icon,date:$("#exDate").value,amount,notes:$("#exNotes").value};
      if(e) await api("expenses/"+e.id,{method:"PUT",body}); else await api("expenses",{method:"POST",body});
      closeSheet();toast(e?"Despesa atualizada":"Despesa lançada");S.tab="despesas";await refresh();
    }catch(err){$("#exErr").textContent=err.message;$("#exErr").classList.remove("hidden");$(".sheet").scrollTo({top:0,behavior:"smooth"});btn.disabled=false}
  };
}

/* =========================================================
   Ajustes (administrador)
   ========================================================= */
/* cada assunto é uma gaveta fechada, com o resumo ao lado do título */
const ajSecao=(chave,titulo,resumo,corpo)=>`<div class="pen ${S[chave]?"aberto":""}">
      <h2><button class="pen-abre" data-ajuda="${chave}" aria-expanded="${!!S[chave]}" aria-controls="aj-${chave}">${titulo}<span class="muted">${resumo}</span>${ic("right",16,2)}</button></h2>
      <div class="ny-gaveta" id="aj-${chave}"><div><div class="aj-corpo">${corpo}</div></div></div>
    </div>`;
const ajNum=(id,rotulo,valor,attrs)=>`<label class="aj-linha"><span>${rotulo}</span><input type="number" id="${id}" value="${valor}" ${attrs}></label>`;
function renderAdmin(v){
  const c=S.config,ny=NY();
  S.famTab=Math.min(Math.max(0,S.famTab||0),c.families.length-1);
  const limite='min="0" max="50" step="1" inputmode="numeric"';
  const cobranca=`
        <div class="aj-grupo"><h3>Valores</h3>
          ${ajNum("cfgRate","Valor da diária (R$)",c.dailyRate,'min="0" step="1" inputmode="decimal"')}
          ${ajNum("cfgSaldoAnt","Saldo dos anos anteriores (R$)",saldoAnterior(),'step="0.01" inputmode="decimal"')}
          ${ajuda("ajInfoValores","Como esses valores contam","A nova diária vale só para reservas feitas depois da mudança. O saldo dos anos anteriores é o dinheiro que já estava em caixa antes do app e entra só em “Todos os anos”, no Financeiro.")}
        </div>
        <div class="aj-grupo"><h3>Reservas futuras por família</h3>
          ${ajNum("cfgMaxTotal","Máximo no total",c.maxTotal??2,limite)}
          ${ajNum("cfgMaxCommon","Máximo em tempo comum",c.maxCommon??2,limite)}
          ${ajNum("cfgMaxHoliday","Máximo em feriados",c.maxHoliday??2,limite)}
          ${ajuda("ajInfoLimites","Como conta o limite","Uma reserva que inclui qualquer feriado, da entrada à saída, conta como feriado. Use 0 para não limitar.")}
        </div>
        <div class="aj-grupo"><h3>Diárias</h3>
          ${ajNum("cfgMaxNightsCommon","Máximo por estadia",c.maxNightsCommon??10,limite)}
          ${ajNum("cfgMaxNightsPeak","Máximo em janeiro e julho",c.maxNightsPeak??6,limite)}
          ${ajNum("cfgMaxDaysYear","Máximo por família no ano",maxDaysYear(),'min="0" max="366" step="1" inputmode="numeric"')}
          ${ajuda("ajInfoDiarias","Como contam as diárias","O máximo por estadia vale com ou sem feriado. O do ano soma todas as reservas da família, já feitas e futuras; ao chegar nele, ela não marca mais naquele ano. Use 0 para não limitar.")}
        </div>
        <label class="aj-linha aj-marca"><span>Permitir duas famílias no mesmo período</span><input type="checkbox" id="cfgOverlap" ${c.allowOverlap?"checked":""}></label>
        <button class="btn" id="saveCfg">Salvar cobrança e regras</button>`;
  const familias=`
        <div class="seg seg-scroll" id="famTabs" role="tablist">${c.families.map((f,i)=>`<button type="button" role="tab" class="${i===S.famTab?"on":""}" data-ftab="${i}" style="--fc:${f.color}"><i class="dot"></i><span>${esc(f.name.split(" ")[0])}</span></button>`).join("")}</div>
        <div id="famEdit">${c.families.map((f,i)=>`
          <div class="aj-fam ${i===S.famTab?"":"hidden"}" data-i="${i}" data-color="${f.color}" style="--fc:${f.color}" role="tabpanel">
            <div class="aj-nome">
              <label class="field"><span>Nome da família</span><input id="famName${i}" data-k="name" value="${esc(f.name)}"></label>
              <button class="btn danger" data-rmfam="${i}" aria-label="Remover família">${ic("trash",16)}</button>
            </div>
            <div class="field"><span>Cor</span><div class="swatches">${PALETTE.concat(PALETTE.includes(f.color.toUpperCase())?[]:[f.color]).map(col=>`<button type="button" style="--sw:${col}" class="${col.toUpperCase()===f.color.toUpperCase()?"on":""}" data-sw="${col}" aria-label="Cor ${col}"></button>`).join("")}</div></div>
            <label class="field"><span>Integrantes (um por linha) · <span class="muted" data-count>${plural(f.members.length,"integrante")}</span></span><textarea id="famMembers${i}" rows="${Math.max(4,Math.min(10,f.members.length+1))}" data-k="members" placeholder="Ex.: Tio João">${esc(f.members.join("\n"))}</textarea></label>
          </div>`).join("")}
        </div>
        <div class="aj-botoes"><button class="btn" id="saveFams">Salvar famílias</button><button class="btn ghost" id="addFam">${ic("plus",16)}Adicionar</button></div>`;
  const reveillon=`
        <div class="aj-grupo" id="nyOrder"><h3>Ordem das famílias</h3>${ny.order.map((id,i,arr)=>`
          <div class="aj-linha" data-id="${id}" style="--fc:${fam(id).color}"><span class="num aj-pos">${i+1}</span><i class="dot"></i><span>${esc(fam(id).name)}</span>
            <button class="ibtn" data-up="${i}" ${i===0?"disabled":""} aria-label="Subir">${ic("left",16)}</button>
            <button class="ibtn" data-down="${i}" ${i===arr.length-1?"disabled":""} aria-label="Descer">${ic("right",16)}</button></div>`).join("")}
          ${c.families.filter(f=>!ny.order.includes(f.id)).map(f=>`<div class="aj-linha" style="--fc:${f.color}"><span class="num aj-pos">–</span><i class="dot"></i><span>${esc(f.name)}</span><button class="btn ghost" data-addord="${f.id}">Incluir</button></div>`).join("")}
        </div>
        <div class="aj-grupo"><h3>Ponto de partida</h3>
          ${ajNum("nyAnchorYear","Ano de referência",ny.anchorYear,'min="2000" max="2100" inputmode="numeric"')}
          <label class="aj-linha"><span>Família desse Réveillon</span><select id="nyAnchorFam">${ny.order.map(id=>`<option value="${id}" ${id===ny.anchorFamily?"selected":""}>${esc(fam(id).name)}</option>`).join("")}</select></label>
          ${ajuda("ajInfoNY","Como a sequência é calculada",`O Réveillon de ${ny.anchorYear} → ${ny.anchorYear+1} foi da família ${esc(fam(ny.anchorFamily).name)}. Os anos seguintes seguem a ordem acima. Trocas são registradas no Painel.`)}
        </div>
        <button class="btn" id="saveNY">Salvar sequência</button>`;
  const tipos=S.expenseTypes||[];
  const tiposHtml=`<div class="aj-grupo">${tipos.map(t=>`<div class="aj-linha"><span class="aj-ic">${ic(t.icon,16)}</span>
          <span>${esc(t.name)} <small>${esc(t.group)}${t.createdBy?" · "+esc(nomeDe(t.createdBy)):""}</small></span>
          <button class="btn danger" data-deltype="${t.id}" aria-label="Excluir tipo">${ic("trash",16)}</button></div>`).join("")}
          ${ajuda("ajInfoTipos","O que acontece ao excluir","Excluir um tipo não apaga as despesas já lançadas com ele.")}</div>`;
  const logins=`<div class="aj-grupo">${S.accounts.map(a=>`<div class="aj-linha"><span class="aj-ic">${ic(a.role==="admin"?"shield":"pen",16)}</span>
          <span>${esc(a.name)} <small>${ROLE_NAME[a.role]} · usuário ${esc(a.username)}${a.active?"":" · ainda não ativado"}</small></span>
          <button class="btn ghost" data-acc="${a.role}">Editar</button></div>`).join("")}
          ${ajuda("ajInfoLogins","Quem pode alterar",`Qualquer pessoa com o link vê a agenda. Só esses dois logins fazem alterações. ${ROLE_NAME.admin}: reservas, pagamentos, famílias, diária e logins. ${ROLE_NAME.editor}: marca, edita e cancela reservas.`)}</div>`;
  v.innerHTML=`<div class="painel ajustes" style="--fc:var(--accent)">
    <section class="hero">
      <p class="hero-rot"><i class="dot"></i>Valor da diária</p>
      ${heroValor(c.dailyRate)}
      <p class="hero-nota">Por dia, por reserva</p>
      <button class="hero-btn" id="mudarDiaria">Alterar valor ${ic("right",16)}</button>
    </section>
    <div class="aj-lista">
      ${ajSecao("ajCobranca","Cobrança e regras","",cobranca)}
      ${ajSecao("ajFamilias","Famílias e integrantes",plural(c.families.length,"família"),familias)}
      ${ajSecao("ajReveillon","Sequência do Réveillon","",reveillon)}
      ${tipos.length?ajSecao("ajTipos","Tipos de despesa criados",plural(tipos.length,"tipo"),tiposHtml):""}
      ${ajSecao("ajLogins","Logins",plural(S.accounts.length,"login"),logins)}
    </div></div>`;
  bindAjuda(v);
  /* com algo digitado e ainda não salvo, a atualização automática espera (ver o fim do arquivo) */
  $(".ajustes",v).addEventListener("input",()=>{S.ajSujo=true});
  $("#mudarDiaria").onclick=()=>{
    if(!S.ajCobranca) $('[data-ajuda="ajCobranca"]',v).click();
    setTimeout(()=>{const i=$("#cfgRate");if(i){i.scrollIntoView({block:"center",behavior:"smooth"});i.focus({preventScroll:true});i.select()}},280);
  };

  $("#saveCfg").onclick=async()=>{
    try{await api("config",{method:"PUT",body:{...S.config,dailyRate:Number($("#cfgRate").value),maxTotal:Number($("#cfgMaxTotal").value),maxCommon:Number($("#cfgMaxCommon").value),maxHoliday:Number($("#cfgMaxHoliday").value),maxNightsCommon:Number($("#cfgMaxNightsCommon").value),maxNightsPeak:Number($("#cfgMaxNightsPeak").value),maxDaysYear:Number($("#cfgMaxDaysYear").value),saldoAnterior:Number($("#cfgSaldoAnt").value),allowOverlap:$("#cfgOverlap").checked}});toast("Cobrança e regras salvas");S.ajSujo=false;await refresh()}catch(e){toast(e.message,"info")}
  };
  const readFams=()=>$$("#famEdit [data-i]").map(el=>{
    const f=S.config.families[+el.dataset.i]||{};
    return{id:f.id,name:$('[data-k="name"]',el).value,color:el.dataset.color,members:$('[data-k="members"]',el).value.split("\n").map(s=>s.trim()).filter(Boolean)};
  });
  $$("[data-sw]",v).forEach(b=>b.onclick=()=>{const box=b.closest("[data-i]");box.dataset.color=b.dataset.sw;$$("[data-sw]",box).forEach(x=>x.classList.toggle("on",x===b));
    const tab=$(`[data-ftab="${box.dataset.i}"]`,v);if(tab)tab.style.setProperty("--fc",b.dataset.sw);box.style.setProperty("--fc",b.dataset.sw);S.ajSujo=true});
  /* abas das famílias: troca sem recarregar, para não perder o que foi digitado */
  $$("[data-ftab]",v).forEach(t=>t.onclick=()=>{S.famTab=+t.dataset.ftab;
    $$("[data-ftab]",v).forEach(x=>x.classList.toggle("on",x===t));
    $$("#famEdit [data-i]",v).forEach(p=>p.classList.toggle("hidden",+p.dataset.i!==S.famTab))});
  $$("#famEdit [data-i]",v).forEach(p=>{const i=p.dataset.i,tab=$(`[data-ftab="${i}"] span`,v);
    $('[data-k="name"]',p).oninput=e=>{if(tab)tab.textContent=e.target.value.split(" ")[0]||"Família"};
    $('[data-k="members"]',p).oninput=e=>{$("[data-count]",p).textContent=plural(e.target.value.split("\n").map(s=>s.trim()).filter(Boolean).length,"integrante")}});
  $("#saveFams").onclick=async()=>{try{await api("config",{method:"PUT",body:{...S.config,families:readFams()}});toast("Famílias salvas");S.ajSujo=false;await refresh()}catch(e){toast(e.message,"info")}};
  $("#addFam").onclick=()=>{
    const used=S.config.families.map(f=>f.color.toUpperCase());
    S.config.families=[...readFams(),{id:"familia-"+Date.now().toString(36),name:"Nova família",color:PALETTE.find(p=>!used.includes(p))||PALETTE[0],members:[]}];
    S.famTab=S.config.families.length-1;S.ajSujo=true;render();toast("Preencha e toque em Salvar famílias","info");
  };
  $$("[data-rmfam]",v).forEach(b=>{
    const i=+b.dataset.rmfam,f=S.config.families[i];
    if(S.allBookings.some(x=>x.familyId===f.id)){b.onclick=()=>toast("Essa família tem reservas e não pode ser removida","info");return}
    armConfirm(b,"",()=>{const fs=readFams();fs.splice(i,1);S.config.families=fs;S.famTab=Math.max(0,i-1);S.ajSujo=true;render();toast("Toque em Salvar famílias para confirmar","info")});
  });
  $$("[data-acc]",v).forEach(b=>b.onclick=()=>openAccount(S.accounts.find(a=>a.role===b.dataset.acc)));
  $$("[data-deltype]",v).forEach(b=>armConfirm(b,"",async()=>{
    try{await api("expense-types/"+b.dataset.deltype,{method:"DELETE"});toast("Tipo excluído");await refresh()}catch(e){toast(e.message,"info")}
  }));
  /* sequência do Réveillon */
  const ord=()=>$$("#nyOrder [data-id]").map(x=>x.dataset.id);
  const mv=(i,d)=>{const o=ord();[o[i],o[i+d]]=[o[i+d],o[i]];S.newYear={...NY(),order:o};S.ajSujo=true;render()};
  $$("[data-up]",v).forEach(b=>b.onclick=()=>mv(+b.dataset.up,-1));
  $$("[data-down]",v).forEach(b=>b.onclick=()=>mv(+b.dataset.down,1));
  $$("[data-addord]",v).forEach(b=>b.onclick=()=>{S.newYear={...NY(),order:[...ord(),b.dataset.addord]};S.ajSujo=true;render()});
  $("#saveNY").onclick=async()=>{
    try{await api("newyear",{method:"PUT",body:{order:ord(),anchorYear:+$("#nyAnchorYear").value,anchorFamily:$("#nyAnchorFam").value}});toast("Sequência salva");S.ajSujo=false;await refresh()}
    catch(e){toast(e.message,"info")}
  };
}

/* =========================================================
   Folhas
   ========================================================= */
function openSheet(html){
  closeSheet();
  const bg=document.createElement("div");bg.className="sheet-bg";
  bg.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  bg.addEventListener("click",e=>{if(e.target===bg||e.target.closest("[data-close]"))closeSheet()});
  document.body.appendChild(bg);document.body.style.overflow="hidden";
}
function closeSheet(){$$(".sheet-bg").forEach(x=>x.remove());document.body.style.overflow=""}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeSheet()});
function sheetHead(t){return `<div class="sheet-h"><h3>${t}</h3><button class="x" data-close aria-label="Fechar">${ic("x",18)}</button></div>`}

/* ---------- cancelar reserva (regra dos 15 dias) ---------- */
const CANCEL_FREE_DAYS=15;
function openCancel(b){
  const f=fam(b.familyId),days=Math.round((parse(b.checkIn)-parse(today()))/86400000);
  const free=days>=CANCEL_FREE_DAYS,blocked=free&&b.paid&&!isAdmin();
  const when=days>0?`<b>${plural(days,"dia")}</b> antes da entrada`:days===0?`A entrada é <b>hoje</b>`:`A estadia <b>já começou</b>`;
  const msg=blocked?`<div class="rule-warn">${ic("info",18)}<span>Esta reserva já foi paga. Só ${PESSOA.admin} pode cancelar sem custo, para devolver o valor.</span></div>`
    :free?`<div class="rule-ok">${ic("check",18,2.2)}<span>Cancelamento sem custo. A reserva sai da agenda, as datas ficam livres e a família não paga nada.</span></div>`
    :`<div class="rule-warn">${ic("info",18)}<span>Cancelamento com menos de ${CANCEL_FREE_DAYS} dias: a família paga todas as diárias, como se tivesse ido. As datas ficam livres e a reserva fica como pendência no financeiro.</span></div>`;
  openSheet(`${sheetHead("Cancelar reserva")}
    <dl class="dl">
      <div><dt>Família</dt><dd><span class="sheet-fam" style="--fc:${f.color}"><i class="dot"></i>${esc(f.name)}</span></dd></div>
      <div><dt>Período</dt><dd>${range(b.checkIn,b.checkOut)} · ${plural(b.nights,"diária")}</dd></div>
      <div><dt>Antecedência</dt><dd>${when}</dd></div>
      <div><dt>A pagar</dt><dd><b class="num">${free?money(0):money(b.amount)}</b>${free?"":` <span class="muted">(${b.nights} × ${money(b.rate)})</span>`}</dd></div>
    </dl>
    ${msg}
    <p class="muted">Regra: cancelando com ${CANCEL_FREE_DAYS} dias ou mais de antecedência, não há custo. Com menos de ${CANCEL_FREE_DAYS} dias, as diárias são cobradas por completo.</p>
    <div class="actions">
      <button class="btn ghost" id="cxBack">Voltar</button>
      <button class="btn danger" id="cxOk" ${blocked?"disabled":""}>${ic("x",18)}Cancelar</button>
    </div>`);
  $("#cxBack").onclick=()=>openDetail(b.id);
  if(!blocked) armConfirm($("#cxOk"),"Confirmar",async()=>{
    try{const r=await api(`bookings/${b.id}/cancel`,{method:"POST"});closeSheet();
      toast(r.free?"Reserva cancelada sem custo":`Reserva cancelada · ${moneyS(b.amount)} a pagar`);await refresh()}catch(e){toast(e.message,"info")}
  });
}

/* ---------- detalhes da reserva ---------- */
function openDetail(id){
  const b=S.allBookings.find(x=>x.id===id);if(!b)return;
  const f=fam(b.familyId),st=statusOf(b);
  const row=(k,val)=>val?`<div><dt>${k}</dt><dd>${val}</dd></div>`:"";
  openSheet(`${sheetHead(`<span class="sheet-fam" style="--fc:${f.color}"><i class="dot"></i>${esc(f.name)}</span>`)}
    <dl class="dl">
      ${row("Entrada",dmw(b.checkIn))}
      ${row("Saída",dmw(b.checkOut))}
      ${row("Diárias",canSeeMoney()?`${b.nights} × ${money(b.rate)}`:String(b.nights))}
      ${row("Responsável",esc(b.responsible))}
      ${row("Quem vai",esc(b.guestNames))}
      ${row("Observações",esc(b.notes))}
      ${canSeeMoney()?row("Valor",`<span class="num">${money(b.amount)}</span>`):""}
      ${canSeeMoney()?row("Pagamento",b.paid?`<span class="pill ok">Pago em ${dm(b.paidAt)}</span>`:`<span class="pill warn">Pendente</span>`):""}
      ${S.me&&b.paid&&b.paymentNote?row("Obs. do pagamento",esc(b.paymentNote)):""}
      ${row("Situação",b.cancelled?`<span class="pill bad">Cancelada</span>`:st==="now"?"Hospedados agora":st==="past"?"Concluída":"Agendada")}
      ${b.cancelled?row("Cancelada em",`${dm(b.cancelledAt.slice(0,10))} · ${b.cancelDays?`${plural(b.cancelDays,"dia")} antes`:"no início"}`):""}
      ${b.cancelled&&b.cancelledBy?row("Cancelada por",esc(b.cancelledBy)):""}
      ${row("Tipo",isNYBooking(b)?"Réveillon (vaga garantida, fora do limite de marcações)":isHolBooking(b)?"Feriado":"Tempo comum")}
      ${row("Feriados",esc(holBetween(b.checkIn,b.checkOut).map(x=>`${x.short} (${dm(x.date)})`).join(", ")))}
      ${row("Marcada por",esc(b.createdByName))}
    </dl>
    ${b.cancelled?`<div class="rule-warn">${ic("info",18)}<span>Cancelada com menos de ${CANCEL_FREE_DAYS} dias de antecedência: a família paga todas as diárias, como se tivesse ido. As datas ficaram livres no calendário.</span></div>`:""}
    ${S.me?(b.paid?(isAdmin()?`<button class="btn ghost full" id="payUndo">${ic("undo",18)}Desfazer pagamento</button>`:""):`
      <div class="box"><h4>${ic("wallet",18)}Registrar pagamento</h4>
        <div class="row2">
          <label class="field"><span>Data</span><input type="date" id="payDate" value="${today()}"></label>
          <label class="field"><span>Observação</span><input id="payNote" placeholder="Ex.: Pix"></label>
        </div>
        <button class="btn full" id="payOk">${ic("check",18,2.2)}Confirmar ${moneyS(b.amount)}</button></div>`):""}
    ${b.cancelled?`
      ${isAdmin()?`<button class="btn danger full" id="dDel">${ic("trash",18)}Excluir reserva e cobrança</button>`:""}`
    :S.me&&st==="past"?`<p class="muted" style="display:flex;gap:6px;align-items:center">${ic("info",16)}Estadia concluída: ainda dá para corrigir entrada, saída e família (por exemplo, se ficaram mais um dia).</p>
      <div class="actions"><button class="btn ghost" id="dEdit">${ic("edit",18)}Editar</button>
      ${isAdmin()?`<button class="btn danger" id="dDel">${ic("trash",18)}Excluir do histórico</button>`:""}</div>`
    :S.me?`<div class="actions">
      <button class="btn ghost" id="dEdit">${ic("edit",18)}Editar</button>
      <button class="btn danger" id="dCancel">${ic("x",18)}Cancelar</button>
    </div>`:""}`);
  if($("#dEdit")) $("#dEdit").onclick=()=>openBooking(b);
  if($("#dCancel")) $("#dCancel").onclick=()=>openCancel(b);
  if($("#dDel")) armConfirm($("#dDel"),"Confirmar",async()=>{
    try{await api("bookings/"+b.id,{method:"DELETE"});closeSheet();toast("Reserva excluída");await refresh()}catch(e){toast(e.message,"info")}
  });
  const pay=async paid=>{
    try{await api(`bookings/${b.id}/payment`,{method:"POST",body:{paid,paidAt:paid?$("#payDate").value:null,paymentNote:paid?$("#payNote").value:""}});
      closeSheet();toast(paid?"Pagamento confirmado":"Pagamento desfeito");await refresh()}catch(e){toast(e.message,"info")}
  };
  if($("#payOk")) $("#payOk").onclick=()=>pay(true);
  if($("#payUndo")) $("#payUndo").onclick=()=>pay(false);
}

/* ---------- nova reserva / editar ---------- */
function openBooking(b=null,startDay=null){
  const data=b?{...b}:{familyId:"",responsible:"",notes:"",checkIn:startDay||"",checkOut:""};
  const rate=b?b.rate:S.config.dailyRate;
  openSheet(`${sheetHead(b?"Editar reserva":"Nova reserva")}
    <div class="form">
      <div id="bkErr" class="err hidden"></div>
      <div class="field" id="fFam"><span>Família</span>
        <div class="fam-pick">${S.config.families.map(f=>`<button type="button" style="--fc:${f.color}" data-fam="${f.id}" class="${data.familyId===f.id?"on":""}"><i class="dot"></i><span>${esc(f.name)}</span></button>`).join("")}</div>
        <div class="quota hidden" id="bkQuota"></div></div>
      <div class="field" id="fPeriod"><span>Período</span>
        <input type="hidden" id="bkIn" value="${data.checkIn}"><input type="hidden" id="bkOut" value="${data.checkOut}">
        <div class="rp" id="rp"></div>
      </div>
      <small class="muted" id="bkLenHint" style="margin-top:-8px"></small>
      <label class="field" id="fResp"><span>Responsável</span><select id="bkResp" required aria-required="true"></select><small class="muted" id="bkRespHint"></small></label>
      <label class="field"><span>Observações <span style="color:var(--ink-3);font-weight:500">(opcional)</span></span><textarea id="bkNotes" rows="2" placeholder="Horário de chegada, pedidos…">${esc(data.notes)}</textarea></label>
      <div class="hol-note hidden" id="bkHol"></div>
      <div class="rule-warn hidden" id="bkRule"></div>
      <div class="rule-warn hidden" id="bkLen"></div>
      <div class="rule-warn hidden" id="bkDays"></div>
      <div class="rule-warn hidden" id="bkNY"></div>
      <div class="chg hidden" id="bkChg"></div>
      <div class="total"><div><small>Valor a pagar</small><span id="bkCalc"></span></div><b class="num" id="bkTotal"></b></div>
      <button class="btn full" id="bkSave">${b?"Salvar alterações":"Confirmar reserva"}</button>
    </div>`);
  let famId=data.familyId;
  /* responsável: só integrantes da família escolhida */
  let respSel=data.responsible||"";
  const fill=()=>{
    const sel=$("#bkResp"),hint=$("#bkRespHint");
    if(!famId){sel.innerHTML=`<option value="">Escolha a família primeiro</option>`;sel.disabled=true;hint.textContent="";return}
    const f=fam(famId),members=[...f.members];
    const legacy=b&&b.familyId===famId&&b.responsible&&!members.includes(b.responsible)?b.responsible:null;
    sel.disabled=false;
    sel.innerHTML=`<option value="">Selecione o responsável</option>`+members.map(m=>`<option value="${esc(m)}">${esc(m)}</option>`).join("")
      +(legacy?`<option value="${esc(legacy)}">${esc(legacy)} (fora da lista)</option>`:"");
    sel.value=(members.includes(respSel)||respSel===legacy)?respSel:(members.length===1?members[0]:"");
    respSel=sel.value;if(sel.value)$("#fResp").classList.remove("invalid");
    hint.textContent=members.length?"":(isAdmin()?"Essa família ainda não tem integrantes. Cadastre em Ajustes → Famílias.":`Essa família ainda não tem integrantes cadastrados. Peça a ${PESSOA.admin} para cadastrar.`);
  };
  $("#bkResp").onchange=e=>{respSel=e.target.value;$("#fResp").classList.remove("invalid")};
  const calc=()=>{const vi=$("#bkIn").value,vo=$("#bkOut").value,n=vi&&vo?nights(vi,vo):0;
    $("#bkCalc").textContent=!vi||!vo?"Escolha a entrada e a saída":n>0?`${plural(n,"diária")} × ${money(rate)}`:"A saída precisa ser depois da entrada";
    $("#bkTotal").textContent=money(Math.max(0,n)*rate);
    const hs=n>0?holBetween($("#bkIn").value,$("#bkOut").value):[];
    $("#bkHol").classList.toggle("hidden",!hs.length);
    $("#bkHol").innerHTML=hs.length?ic("star",18,2)+`<span>Inclui ${hs.length>1?"feriados":"feriado"}: ${esc(hs.map(x=>`${x.short} (${dm(x.date)})`).join(", "))}</span>`:"";
    const qBlocked=rules(n>0?(hs.length>0):null,n>0&&isNYStay(vi,vo));
    /* duração máxima */
    const lEl=$("#bkLen"),hint=$("#bkLenHint");let lBlocked=false;
    if(n>0){const r=maxNightsFor(vi,vo,hs.length>0);
      hint.textContent=r.max>0?`Máximo de ${r.max} diárias${r.why==="janeiro e julho"?" em janeiro e julho":r.why==="Réveillon"?" no Réveillon, somando os dois anos":""}.`:"";
      lBlocked=r.max>0&&n>r.max;
      lEl.classList.toggle("hidden",!lBlocked);
      if(lBlocked) lEl.innerHTML=ic("info",18,2)+`<span>${r.why==="janeiro e julho"?"Em janeiro e julho a":r.why==="Réveillon"?"No Réveillon a":"A"} estadia pode ter no máximo ${r.max} diárias. Esta tem ${n}. Escolha uma saída mais cedo.</span>`;
    }else{hint.textContent="";lEl.classList.add("hidden")}
    /* Réveillon: só a família da vez */
    const nyEl=$("#bkNY");let nyBlocked=false;
    if(n>0&&famId){const bad=nyYearsIn(vi,vo).find(y=>{const o=nyOwner(y);return o&&o!==famId});
      if(bad!==undefined){nyBlocked=true;nyEl.innerHTML=ic("star",18,2)+`<span>O Réveillon ${nyLabel(bad)} é da família ${esc(fam(nyOwner(bad)).name)}, pela sequência. Para ${esc(fam(famId).name)} ir, registre antes uma troca no quadro do Réveillon, no Painel.</span>`}}
    nyEl.classList.toggle("hidden",!nyBlocked);
    /* limite de dias por família no ano */
    const dEl=$("#bkDays"),ov=n>0&&famId?daysOver(famId,vi,vo,b?.id):null;
    dEl.classList.toggle("hidden",!ov);
    if(ov){const left=Math.max(0,ov.max-ov.used);
      dEl.innerHTML=ic("info",18,2)+`<span>${left?`A família ${esc(fam(famId).name)} já usou ${ov.used} de ${ov.max} dias em ${ov.y}. Restam ${left}, e esta estadia tem ${ov.add} em ${ov.y}. Escolha um período menor.`:`A família ${esc(fam(famId).name)} já usou os ${ov.max} dias de ${ov.y}. Não é possível marcar mais neste ano.`}</span>`}
    $("#bkSave").disabled=qBlocked||lBlocked||nyBlocked||!!ov;
    showChange(vi,vo,n);
  };
  /* ao editar: o que muda em relação à reserva original (diárias, valor e dias no ano) */
  const showChange=(vi,vo,n)=>{
    const el=$("#bkChg");
    if(!b||!(n>0)||(vi===b.checkIn&&vo===b.checkOut&&famId===b.familyId)){el.classList.add("hidden");return}
    const dn=n-b.nights,amt=n*rate,sg=x=>x>0?`+${x}`:`${x}`;
    const li=[`<li><span>Período</span><b>${range(b.checkIn,b.checkOut)} → ${range(vi,vo)}</b></li>`,
      `<li><span>Diárias</span><b>${b.nights} → ${n}${dn?` <em>(${sg(dn)})</em>`:""}</b></li>`];
    if(canSeeMoney()) li.push(`<li><span>Valor</span><b>${money(b.amount)} → ${money(amt)}${amt!==b.amount?` <em>(${amt>b.amount?"+":"−"}${money(Math.abs(amt-b.amount))})</em>`:""}</b></li>`);
    const m=maxDaysYear();
    if(famId){const ys=new Set();[b.checkIn,b.checkOut,vi,vo].forEach(d=>ys.add(+d.slice(0,4)));
      [...ys].sort().forEach(y=>{const base=daysUsed(famId,y,b.id),bef=base+(famId===b.familyId?nightsInYear(b.checkIn,b.checkOut,y):0),aft=base+nightsInYear(vi,vo,y);
        if(bef!==aft) li.push(`<li><span>Dias em ${y}${famId===b.familyId?"":` (${esc(fam(famId).name)})`}</span><b>${bef} → ${aft}${m>0?` de ${m}`:""}</b></li>`)})}
    const payNote=b.paid&&amt!==b.amount?`<p>${ic("info",16)}<span>Esta reserva já estava paga (${money(b.amount)}). Com o novo valor, o pagamento volta para <b>pendente</b> e precisa ser registrado de novo.</span></p>`:"";
    el.innerHTML=`<h4>${ic("edit",16)}O que muda</h4><ul>${li.join("")}</ul>${payNote}`;
    el.classList.remove("hidden");
  };
  /* vagas da família e aviso da regra de marcações */
  const rules=(isHol,isNY)=>{
    const qEl=$("#bkQuota"),wEl=$("#bkRule"),L=limits();
    if(!famId){qEl.classList.add("hidden");wEl.classList.add("hidden");return false}
    /* Réveillon: vaga garantida, não conta nem é barrada pelo limite de marcações */
    if(isNY){qEl.classList.add("hidden");wEl.classList.remove("hidden");
      wEl.innerHTML=ic("star",18,2)+`<span>Estadia do Réveillon: é a vaga garantida da família e não conta no limite de marcações. As diárias contam nos dias de cada ano (parte em um ano, parte no outro).</span>`;
      return false}
    const o=openOf(famId,b?.id),cf=L.common>0&&o.common.length>=L.common,hf=L.hol>0&&o.hol.length>=L.hol,tf=L.total>0&&o.all.length>=L.total;
    qEl.classList.remove("hidden");
    qEl.innerHTML=`<span class="muted" style="align-self:center">Em aberto:</span><span class="qchip ${tf?"full":""}">Total ${quotaTxt(o.all.length,L.total)}</span><span class="qchip ${cf?"full":""} ${isHol===false?"cur":""}">Tempo comum ${quotaTxt(o.common.length,L.common)}</span><span class="qchip ${hf?"full":""} ${isHol===true?"cur":""}">Feriados ${quotaTxt(o.hol.length,L.hol)}</span>${(()=>{const y=+($("#bkIn").value||today()).slice(0,4),u=daysUsed(famId,y,b?.id),m=maxDaysYear();return m>0?`<span class="qchip ${u>=m?"full":""}">Dias em ${y} ${quotaTxt(u,m)}</span>`:""})()}`;
    /* limite total: bloqueia assim que a família é escolhida */
    if(tf){const list=o.all.map(x=>range(x.checkIn,x.checkOut)).join(" e "),free=o.all.map(x=>x.checkOut).sort()[0];
      wEl.classList.remove("hidden");
      wEl.innerHTML=ic("info",18,2)+`<span>A família ${esc(fam(famId).name)} já tem ${o.all.length} marcações futuras em aberto (${esc(list)}). Ela só pode marcar de novo a partir de ${dm(free)}, quando a primeira terminar.</span>`;
      return true}
    const vo=$("#bkOut").value,blocked=isHol!==null&&vo>today()&&(isHol?hf:cf);
    wEl.classList.toggle("hidden",!blocked);
    if(blocked){const list=(isHol?o.hol:o.common).map(x=>range(x.checkIn,x.checkOut)).join(" e ");
      wEl.innerHTML=ic("info",18,2)+`<span>A família ${esc(fam(famId).name)} já tem ${isHol?L.hol:L.common} ${isHol?"marcações de feriado":"marcações de tempo comum"} em aberto (${esc(list)}). Uma nova só pode ser feita depois que uma delas terminar.</span>`}
    return blocked;
  };
  $$("[data-fam]").forEach(btn=>btn.onclick=()=>{famId=btn.dataset.fam;$("#fFam").classList.remove("invalid");$$("[data-fam]").forEach(x=>x.classList.toggle("on",x===btn));fill();calc()});
  /* calendário do período: 1º toque = entrada, 2º toque = saída */
  /* datas passadas bloqueadas para todos (ao editar estadia em andamento, mantém a entrada original) */
  /* nova reserva: só de hoje em diante. Editando (futura, em andamento ou concluída): qualquer dia,
     inclusive passado (chegou depois, saiu depois etc.) */
  const minDay=b?"":today();
  /* dias ocupados → família que reservou (para pintar na cor dela) */
  const busy=new Map();
  if(!S.config.allowOverlap) S.bookings.forEach(x=>{if(b&&x.id===b.id)return;for(let d=x.checkIn;d<x.checkOut;d=addDays(d,1))busy.set(d,x.familyId)});
  let rpSel={a:data.checkIn||"",b:data.checkOut||""},rpMsg="";
  /* nova reserva aberta já com uma data que está ocupada (ex.: tocando no calendário): começa sem período */
  if(!b&&rpSel.a){let hit=busy.has(rpSel.a);if(rpSel.b)for(let d=rpSel.a;d<rpSel.b&&!hit;d=addDays(d,1))hit=busy.has(d);
    if(hit){rpSel={a:"",b:""};$("#bkIn").value="";$("#bkOut").value="";rpMsg="O dia escolhido já está reservado. Toque em um dia livre para a entrada."}}
  const f0=parse(rpSel.a||data.checkIn||today());let rpM={y:f0.getFullYear(),m:f0.getMonth()};
  const drawRP=()=>{
    const {y,m}=rpM,first=new Date(y,m,1),days=new Date(y,m+1,0).getDate(),t=today();
    const title=first.toLocaleDateString("pt-BR",{month:"long"});
    let cells="";for(let i=0;i<first.getDay();i++)cells+=`<span class="rp-d out"></span>`;
    /* depois de escolher a entrada: dias além do limite de diárias ficam travados */
    const tooFar=s=>{if(!rpSel.a||rpSel.b||s<=rpSel.a)return false;const r=maxNightsFor(rpSel.a,s,false);return r.max>0&&nights(rpSel.a,s)>r.max};
    for(let dd=1;dd<=days;dd++){
      const s=`${y}-${pad(m+1)}-${pad(dd)}`,{a,b:z}=rpSel,off=s<minDay||tooFar(s);
      const bf=busy.get(s),prevB=busy.get(addDays(s,-1)),nextB=busy.get(addDays(s,1)),wd=(first.getDay()+dd-1)%7;
      const cls=[off?"dis":"",bf?"busy":"",bf&&(prevB!==bf||wd===0)?"bs":"",bf&&(nextB!==bf||wd===6||dd===days)?"be":"",bf&&dd===1?"bs":"",holOn(s).length?"hol":"",s===t?"today":"",
        a&&s===a?"start":"",z&&s===z?"end":"",a&&z&&s>a&&s<z?"in":"",a&&z?"has":""].join(" ");
      const bn=bf?fam(bf).name:"";
      cells+=`<button type="button" class="rp-d ${cls}" data-rp="${s}" ${off?"disabled":""} ${bf?`style="--bc:${fam(bf).color}" title="Reservado · ${esc(bn)}"`:""} aria-label="${dmw(s)}${bf?` · reservado para ${esc(bn)}`:""}"><span>${dd}</span></button>`;
    }
    const nm=n=>n?plural(n,"diária"):"";
    const sum=rpSel.a?`<div class="rp-sum"><div><small>Entrada</small><b>${dmw(rpSel.a)}</b></div><div><small>Saída</small><b>${rpSel.b?dmw(rpSel.b):"—"}</b></div></div>`:"";
    const lastOut=()=>{let d=rpSel.a,last=null;for(let i=0;i<70;i++){d=addDays(d,1);const r=maxNightsFor(rpSel.a,d,false);if(r.max>0&&nights(rpSel.a,d)>r.max)break;last=d}return last};
    const hint=rpMsg||(!rpSel.a?"Toque no dia de entrada.":!rpSel.b?`Agora toque no dia de saída${(()=>{const l=lastOut();return l?` (até ${dm(l)})`:""})()}.`:`${nm(nights(rpSel.a,rpSel.b))} · toque em outro dia para recomeçar.`);
    $("#rp").innerHTML=`${sum}
      <div class="rp-head"><button type="button" class="ibtn" id="rpPrev" aria-label="Mês anterior">${ic("left",16)}</button>
        <b>${title[0].toUpperCase()+title.slice(1)} ${y}</b>
        <button type="button" class="ibtn" id="rpNext" aria-label="Próximo mês">${ic("right",16)}</button></div>
      <div class="rp-dow">${SEM.map(d=>`<div>${d[0].toUpperCase()}</div>`).join("")}</div>
      <div class="rp-grid">${cells}</div>
      <div class="rp-hint ${rpMsg?"warn":""}">${hint}</div>
      <div class="rp-legend"><span><i class="lg busy"></i>Já reservado (cor da família)</span><span><i class="lg hol"></i>Feriado</span></div>`;
    $("#rpPrev").onclick=()=>{rpM.m--;if(rpM.m<0){rpM.m=11;rpM.y--}drawRP()};
    $("#rpNext").onclick=()=>{rpM.m++;if(rpM.m>11){rpM.m=0;rpM.y++}drawRP()};
    $$("[data-rp]",$("#rp")).forEach(x=>x.onclick=()=>pickRP(x.dataset.rp));
  };
  const pickRP=s=>{
    rpMsg="";
    if(!rpSel.a||rpSel.b||s<=rpSel.a){
      if(busy.has(s)){rpMsg=`Esse dia já está reservado para ${esc(fam(busy.get(s)).name)}. Escolha outro dia de entrada.`;drawRP();return}
      rpSel={a:s,b:""};
    }else{
      let clash=false;for(let d=rpSel.a;d<s;d=addDays(d,1))if(busy.has(d)){clash=true;break}
      if(clash){
        /* tocou num dia livre depois de uma reserva: vira a nova entrada, em vez de travar */
        if(!busy.has(s)){rpSel={a:s,b:""};$("#bkIn").value=s;$("#bkOut").value="";rpMsg="";drawRP();calc();return}
        rpMsg="O período passa por dias já reservados. Escolha uma saída antes deles.";drawRP();return}
      rpSel.b=s;
    }
    $("#bkIn").value=rpSel.a;$("#bkOut").value=rpSel.b;
    $("#fPeriod").classList.remove("invalid");drawRP();calc();
  };
  drawRP();
  fill();calc();
  $("#bkSave").onclick=async()=>{
    const btn=$("#bkSave");btn.disabled=true;$("#bkErr").classList.add("hidden");
    const body={familyId:famId,responsible:$("#bkResp").value,notes:$("#bkNotes").value,checkIn:$("#bkIn").value,checkOut:$("#bkOut").value};
    try{
      /* campos obrigatórios: família, entrada, saída e responsável */
      $$(".field.invalid").forEach(x=>x.classList.remove("invalid"));
      const miss=[];
      if(!famId){miss.push("família");$("#fFam").classList.add("invalid")}
      if(!body.checkIn||!body.checkOut){miss.push(!body.checkIn?"período":"dia de saída");$("#fPeriod").classList.add("invalid")}
      if(!body.responsible){miss.push("responsável");$("#fResp").classList.add("invalid")}
      if(miss.length) throw new Error(`Preencha os campos obrigatórios: ${miss.join(", ")}.`);
      if(body.checkOut<=body.checkIn){$("#fPeriod").classList.add("invalid");throw new Error("A saída precisa ser depois da entrada.")}
      if(b) await api("bookings/"+b.id,{method:"PUT",body}); else await api("bookings",{method:"POST",body});
      closeSheet();toast(b?(b.paid&&nights(body.checkIn,body.checkOut)*rate!==b.amount?"Reserva atualizada · pagamento voltou para pendente":"Reserva atualizada"):"Reserva confirmada");await refresh();
    }catch(e){$("#bkErr").textContent=e.message;$("#bkErr").classList.remove("hidden");$(".sheet").scrollTo({top:0,behavior:"smooth"});btn.disabled=false}
  };
}

/* ---------- entrar ---------- */
function openLogin(){
  openSheet(`${sheetHead("Entrar")}
    <p class="muted" style="font-size:14px">A agenda é aberta para todos. O login é só para quem marca e gerencia as reservas.</p>
    <form class="form" id="loginForm" autocomplete="on">
      <div id="loginErr" class="err hidden"></div>
      <label class="field"><span>Usuário</span><input id="lgUser" name="username" autocapitalize="none" autocomplete="username" required></label>
      <label class="field"><span>Senha</span><input id="lgPass" name="password" type="password" autocomplete="current-password" required></label>
      <button class="btn full" type="submit">${ic("login",18)}Entrar</button>
    </form>`);
  $("#loginForm").addEventListener("submit",async e=>{
    e.preventDefault();const btn=e.target.querySelector("button");btn.disabled=true;$("#loginErr").classList.add("hidden");
    try{const d=await api("login",{method:"POST",body:{username:$("#lgUser").value,password:$("#lgPass").value}});
      setToken(d.token);closeSheet();await refresh();toast(`Olá, ${nomeDe(d.me.name).split(" ")[0]}`)}
    catch(err){$("#loginErr").textContent=err.message;$("#loginErr").classList.remove("hidden");btn.disabled=false}
  });
}
function logout(){setToken(null);closeSheet();if(S.tab==="admin")S.tab="painel";refresh();toast("Você saiu. A agenda continua visível.","logout")}

/* ---------- minha conta ---------- */
function openMe(){
  openSheet(`${sheetHead("Minha conta")}
    <div class="acc-row" style="padding:0"><span class="acc-ic">${ic(S.me.role==="admin"?"shield":"pen",20)}</span>
      <div class="acc-main"><b>${esc(S.me.name)}</b><span>${ROLE_NAME[S.me.role]} · usuário ${esc(S.me.username)}</span></div></div>
    <div class="form">
      <div id="mErr" class="err hidden"></div>
      <label class="field"><span>Senha atual</span><input type="password" id="mCur" autocomplete="current-password"></label>
      <label class="field"><span>Nova senha</span><input type="password" id="mNew" autocomplete="new-password" placeholder="Mínimo 8 caracteres"></label>
      <button class="btn full" id="mSave">${ic("lock",18)}Trocar senha</button>
      <button class="btn ghost full" id="mOut">${ic("logout",18)}Sair</button>
    </div>`);
  $("#mOut").onclick=logout;
  $("#mSave").onclick=async()=>{
    try{const d=await api("me/password",{method:"POST",body:{current:$("#mCur").value,next:$("#mNew").value}});setToken(d.token);closeSheet();toast("Senha alterada")}
    catch(e){$("#mErr").textContent=e.message;$("#mErr").classList.remove("hidden")}
  };
}

/* ---------- logins (administrador) ---------- */
function openAccount(a){
  openSheet(`${sheetHead(`Login de ${esc(a.name)}`)}
    <div class="form">
      <div id="uErr" class="err hidden"></div>
      <label class="field"><span>Nome que aparece</span><input id="uName" value="${esc(a.name)}" placeholder="Ex.: ${PESSOA[a.role]}"></label>
      <label class="field"><span>Usuário</span><input id="uUser" value="${esc(a.username)}" autocapitalize="none" placeholder="ex.: editor"></label>
      <label class="field"><span>${a.active?"Nova senha":"Senha"}</span><input id="uPass" type="password" autocomplete="new-password" placeholder="${a.active?"Deixe vazio para manter a atual":"Mínimo 8 caracteres"}"></label>
      ${a.role==="admin"?`<label class="field"><span>Sua senha atual (para mudar usuário ou senha)</span><input id="uCur" type="password" autocomplete="current-password"></label>`:""}
      <p class="muted">Use letras minúsculas, sem espaço nem acento. Ao trocar a senha, quem estava conectado com a antiga é desconectado.</p>
      <button class="btn full" id="uSave">Salvar login</button>
    </div>`);
  $("#uSave").onclick=async()=>{
    try{const d=await api("accounts/"+a.role,{method:"PUT",body:{name:$("#uName").value,username:$("#uUser").value,password:$("#uPass").value,current:$("#uCur")?.value||""}});
      if(d.token)setToken(d.token);closeSheet();toast("Login atualizado");await refresh()}
    catch(e){$("#uErr").textContent=e.message;$("#uErr").classList.remove("hidden")}
  };
}

/* =========================================================
   Início
   ========================================================= */
async function iniciar(){
  S.falhou=false;render();
  try{await load()}catch(e){S.falhou=!S.config}
  render();
}
(async()=>{
  S.token=store.get("apto_token");
  const saved=store.get("apto_tab");if(saved&&TABS.some(t=>t[0]===abaDe(saved)))S.tab=saved;
  await iniciar();
  const livre=()=>!$(".sheet-bg")&&!S.ajSujo; /* não atualiza por cima do que está sendo editado */
  setInterval(()=>{if(livre())refresh()},60000);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&livre())refresh()});
})();
