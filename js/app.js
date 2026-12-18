const WA = window.WHATSAPP || "5493573445906";
const configurado = window.SUPABASE_URL && !window.SUPABASE_URL.startsWith("PEGAR");
const db = configurado ? window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY) : null;

// Datos de respaldo: se usan si Supabase todavía no está configurado
const RESPALDO = [
 {tipo:"Casa",tag:"Se vende",estado:"Disponible",titulo:"Casa en Villa del Rosario",lugar:"Norberto Dutari 1161",descripcion:"Ideal para tu próximo proyecto.",precio:"Consultar"},
 {tipo:"Casa",tag:"Se vende",estado:"Disponible",titulo:"Casa en Luque",lugar:"Salta esq. Ruta Provincial 13",descripcion:"Ideal para tu próximo proyecto.",precio:"Consultar"},
 {tipo:"Terreno",tag:"Se vende",estado:"Disponible",titulo:"Terreno en Valle Mitimay",lugar:"Ruta 5, Comuna Villa del Prado",descripcion:"Ideal para tu próximo proyecto.",precio:"Consultar"}
];
let PROPS = [];
const ESTADOS = ['Disponible','Reservada','Vendida','Alquilada'];
const ICON={Casa:'<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V21H3z"/><path d="M9 21v-6h6v6"/></svg>',Terreno:'<svg viewBox="0 0 24 24"><path d="M2 19c4-6 8-6 10-3s6 2 10-4M2 22h20M12 5v7M9 8l3-3 3 3"/></svg>'};
const grid=document.getElementById('grid'),fil=document.getElementById('filters');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function render(t){
 const lista=PROPS.filter(p=>t==='Todas'||p.tipo===t);
 if(!lista.length){grid.innerHTML='<p style="grid-column:1/-1;text-align:center;color:var(--muted)">Pronto vamos a sumar nuevas propiedades.</p>';return}
 grid.innerHTML=lista.map(p=>{
  const estado=ESTADOS.includes(p.estado)?p.estado:'Disponible';
  const cerrada=estado==='Vendida'||estado==='Alquilada';
  const msg=encodeURIComponent('Hola, me interesa: '+p.titulo+' ('+p.lugar+')');
  const img=p.imagen_url?`<img src="${esc(p.imagen_url)}" alt="${esc(p.titulo)}" loading="lazy">`:(ICON[p.tipo]||ICON.Casa);
  return `<article class="card${cerrada?' cerrada':''}"><div class="ph ${p.tipo==='Terreno'?'t':''}">${img}<div class="estado e-${estado.toLowerCase()}">${estado}</div><span>${esc(p.tag)}</span></div><div class="body"><h3>${esc(p.titulo)}</h3><p>${esc(p.lugar)}</p><p>${esc(p.descripcion)}</p><div class="row"><span class="price">${esc(p.precio)}</span><a class="btn btn-wine btn-sm" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${msg}">${cerrada?'No disponible':'Consultar'}</a></div></div></article>`}).join('');
}
function filtros(){
 fil.innerHTML='';
 ['Todas',...new Set(PROPS.map(p=>p.tipo))].forEach((t,i)=>{
  const b=document.createElement('button');b.className='chip'+(i?'':' on');b.textContent=t==='Todas'?'Todas':t+'s';
  b.onclick=()=>{fil.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));b.classList.add('on');render(t)};fil.appendChild(b)});
}
async function cargar(){
 if(!db){PROPS=RESPALDO}
 else{
  const {data,error}=await db.from('propiedades').select('*').eq('activa',true).order('created_at',{ascending:false});
  if(error){console.error(error);PROPS=RESPALDO}else PROPS=data;
 }
 // Las disponibles primero, las vendidas/alquiladas al final
 PROPS.sort((a,b)=>(a.estado==='Disponible'?0:1)-(b.estado==='Disponible'?0:1));
 filtros();render('Todas');
}
cargar();

document.getElementById('f').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target);
 const m='Hola, soy '+d.get('n')+'. Necesito: '+d.get('t')+'. '+(d.get('m')||'');
 window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank','noopener')});