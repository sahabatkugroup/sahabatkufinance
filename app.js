const $=id=>document.getElementById(id), KEY='sahabatku_session';
const sesi=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch{return null}};
let tt;window.toast=window.showToast=m=>{const t=$('toast');t.textContent=m;t.style.display='block';clearTimeout(tt);tt=setTimeout(()=>t.style.display='none',3000)};
window.muatStatusPengajuan=async()=>{};
window.kurirData={};window.getCloudKurirList=()=>window.kurirData;
window.navigateTo=(id,push=true)=>{
  const s=sesi();if(!s)id='screen-login';
  if(['screen-admin-order-deposit','screen-input-orderan'].includes(id)&&s.kategori==='HRD')id='screen-admin-dashboard';
  document.querySelectorAll('.pg').forEach(e=>e.classList.toggle('active',e.id===id));
  document.body.classList.toggle('in',!!s);
  document.querySelectorAll('#side [data-go]').forEach(b=>b.classList.toggle('on',b.dataset.go===id));
  document.querySelectorAll('.s-dep,#m-dep,#m-ord').forEach(b=>b.classList.toggle('hidden',s?.kategori==='HRD'));
  if(push)history.pushState({id},'');scrollTo(0,0);
  if(id==='screen-kas')window.muatKas?.();
  if(id==='screen-admin-saving'){tab(false);window.muatSavingAdmin?.()}
  window.svWatch?.();
};
function tab(aju){$('v-data').classList.toggle('hidden',aju);$('v-aju').classList.toggle('hidden',!aju);$('t-data').classList.toggle('on',!aju);$('t-aju').classList.toggle('on',aju);if(aju)window.muatStatusPengajuan()}
window.masuk=()=>{const s=sesi();if(s){$('nama').textContent=s.nama;$('peran').textContent=s.kategori;$('m-dep').classList.toggle('hidden',s.kategori==='HRD')}navigateTo(s?'screen-admin-dashboard':'screen-login',false)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)navigateTo(b.dataset.go)});
$('sv-kembali').onclick=()=>{if(!window.svInnerBack?.())navigateTo('screen-admin-dashboard')};
new MutationObserver(()=>$('sv-judul').textContent=document.querySelector('#sv-a-root .sv-hero[style] h3')?.textContent||'Sahabatku Saving').observe($('sv-a-root'),{childList:true,subtree:true});
$('t-data').onclick=()=>tab(false);$('t-aju').onclick=()=>tab(true);$('sp-filter-bulan').value=new Date(Date.now()+252e5).toISOString().slice(0,7);
$('sp-filter-bulan').onchange=()=>window.muatStatusPengajuan();
$('eye').onclick=()=>$('p').type=$('p').type==='password'?'text':'password';
$('out').onclick=()=>{localStorage.removeItem(KEY);location.reload()};
onpopstate=e=>{if($('screen-admin-saving').classList.contains('active')&&window.svInnerBack?.()){history.pushState({id:'screen-admin-saving'},'');return}navigateTo(e.state?.id||'screen-admin-dashboard',false)};
let dp;const dls=document.querySelectorAll('.dl');
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)dls.forEach(x=>x.classList.add('hidden'));
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e});
addEventListener('appinstalled',()=>dls.forEach(x=>x.classList.add('hidden')));
dls.forEach(x=>x.onclick=()=>{if(dp){dp.prompt();dp=null}else toast(/iphone|ipad|ipod/i.test(navigator.userAgent)?'Di Safari, tekan tombol Bagikan, lalu pilih "Tambah ke Layar Utama".':'Buka menu browser, lalu pilih "Tambahkan ke layar utama".')});
addEventListener('load',()=>{masuk();window.lucide?.createIcons()});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
