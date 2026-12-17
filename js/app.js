// Para agregar una propiedad: sumá un objeto a esta lista.
const PROPS=[
 {tipo:"Casa",tag:"Se vende",titulo:"Casa en Villa del Rosario",lugar:"Norberto Dutari 1161",desc:"Ideal para tu próximo proyecto.",precio:"Consultar"},
 {tipo:"Casa",tag:"Se vende",titulo:"Casa en Luque",lugar:"Salta esq. Ruta Provincial 13",desc:"Ideal para tu próximo proyecto.",precio:"Consultar"},
 {tipo:"Terreno",tag:"Se vende",titulo:"Terreno en Valle Mitimay",lugar:"Ruta 5, Comuna Villa del Prado",desc:"Ideal para tu próximo proyecto.",precio:"Consultar"}
];
const ICON={Casa:'<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V21H3z"/><path d="M9 21v-6h6v6"/></svg>',Terreno:'<svg viewBox="0 0 24 24"><path d="M2 19c4-6 8-6 10-3s6 2 10-4M2 22h20M12 5v7M9 8l3-3 3 3"/></svg>'};
const grid=document.getElementById('grid'),fil=document.getElementById('filters');
function esc(s){return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function render(t){
 grid.innerHTML=PROPS.filter(p=>t==='Todas'||p.tipo===t).map(p=>{
  const msg=encodeURIComponent('Hola, me interesa: '+p.titulo+' ('+p.lugar+')');
  return `<article class="card"><div class="ph ${p.tipo==='Terreno'?'t':''}">${ICON[p.tipo]||''}<span>${esc(p.tag)}</span><em>Fotos a pedido</em></div><div class="body"><h3>${esc(p.titulo)}</h3><p>${esc(p.lugar)}</p><p>${esc(p.desc)}</p><div class="row"><span class="price">${esc(p.precio)}</span><a class="btn btn-wine btn-sm" target="_blank" rel="noopener" href="https://wa.me/5493573451293?text=${msg}">Consultar</a></div></div></article>`}).join('');
}
['Todas',...new Set(PROPS.map(p=>p.tipo))].forEach((t,i)=>{
 const b=document.createElement('button');b.className='chip'+(i?'':' on');b.textContent=t==='Todas'?'Todas':t+'s';
 b.onclick=()=>{fil.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));b.classList.add('on');render(t)};fil.appendChild(b)});
render('Todas');
document.getElementById('f').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target);
 const m='Hola, soy '+d.get('n')+'. Necesito: '+d.get('t')+'. '+(d.get('m')||'');
 window.open('https://wa.me/5493573451293?text='+encodeURIComponent(m),'_blank','noopener')});