const db=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY);
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let items=[],editId=null,editImg=null;

async function sesion(){
 const {data:{session}}=await db.auth.getSession();
 $('login').hidden=!!session;$('app').hidden=!session;
 if(session)listar();
}
$('fl').onsubmit=async e=>{e.preventDefault();
 const {error}=await db.auth.signInWithPassword({email:$('em').value,password:$('pw').value});
 $('le').textContent=error?'Email o contraseña incorrectos.':'';if(!error)sesion()};
$('out').onclick=async()=>{await db.auth.signOut();sesion()};

async function listar(){
 const {data,error}=await db.from('propiedades').select('*').order('created_at',{ascending:false});
 if(error){$('lista').textContent='Error al cargar: '+error.message;return}
 items=data;
 $('lista').innerHTML=items.length?items.map(p=>`<div class="item"><div class="nofoto" style="${p.imagen_url?'display:none':''}"></div>${p.imagen_url?`<img src="${esc(p.imagen_url)}" alt="">`:''}<div class="${p.activa?'':'off'}"><b>${esc(p.titulo)}</b><br><small>${esc(p.tipo)} · ${esc(p.tag)} · ${esc(p.estado||'Disponible')} · ${esc(p.lugar)}${p.activa?'':' · oculta'}</small></div><button class="btn btn-line btn-sm" data-e="${p.id}">Editar</button><button class="btn btn-line btn-sm" data-d="${p.id}">Borrar</button></div>`).join(''):'<p class="msg">Todavía no hay propiedades.</p>';
}
$('lista').onclick=async e=>{
 const ed=e.target.dataset.e,del=e.target.dataset.d;
 if(ed){const p=items.find(x=>x.id===ed),f=$('fp');
  for(const k of ['tipo','tag','titulo','lugar','precio','descripcion','estado'])f.elements[k].value=p[k]??'';
  f.elements.activa.checked=p.activa;editId=p.id;editImg=p.imagen_url;
  $('ft').textContent='Editando propiedad';$('cn').hidden=false;scrollTo({top:0,behavior:'smooth'})}
 if(del&&confirm('¿Borrar esta propiedad?')){
  const {error}=await db.from('propiedades').delete().eq('id',del);
  if(error)alert(error.message);else listar()}
};
function reset(){$('fp').reset();editId=null;editImg=null;$('ft').textContent='Nueva propiedad';$('cn').hidden=true}
$('cn').onclick=reset;

$('fp').onsubmit=async e=>{e.preventDefault();
 const f=e.target,btn=$('sv');btn.disabled=true;$('pm').textContent='Guardando…';
 try{
  let imagen_url=editImg;const file=f.elements.foto.files[0];
  if(file){
   const ext=(file.name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z0-9]/g,'');
   const path=`${crypto.randomUUID()}.${ext}`;
   const {error:ue}=await db.storage.from('propiedades').upload(path,file,{contentType:file.type});
   if(ue)throw ue;
   imagen_url=db.storage.from('propiedades').getPublicUrl(path).data.publicUrl;
  }
  const fila={tipo:f.elements.tipo.value,tag:f.elements.tag.value,titulo:f.elements.titulo.value.trim(),lugar:f.elements.lugar.value.trim(),precio:f.elements.precio.value.trim()||'Consultar',descripcion:f.elements.descripcion.value.trim(),estado:f.elements.estado.value,activa:f.elements.activa.checked,imagen_url};
  const {error}=editId?await db.from('propiedades').update(fila).eq('id',editId):await db.from('propiedades').insert(fila);
  if(error)throw error;
  $('pm').textContent='Guardado.';reset();listar();
 }catch(err){$('pm').textContent='Error: '+err.message}
 btn.disabled=false};

sesion();