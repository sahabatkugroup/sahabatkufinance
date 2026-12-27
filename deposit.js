import{initializeApp,getApps,getApp,getDatabase,ref,get,onValue}from"./fb.js";
const db=getDatabase(getApps().length?getApp():initializeApp({apiKey:"AIzaSyDweL8xXcOu6ZODYzCa1KpqZVPLH5Ocijk",authDomain:"aplikasi-sahabatkugroup.firebaseapp.com",databaseURL:"https://aplikasi-sahabatkugroup-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"aplikasi-sahabatkugroup",storageBucket:"aplikasi-sahabatkugroup.firebasestorage.app",messagingSenderId:"323288632862",appId:"1:323288632862:web:57f12fbb5b18ad0fbd680f",measurementId:"G-788RL05MFR"}));
const API="https://script.google.com/macros/s/AKfycbxfMHYjmhM5IB683WgeQBh5FeuRunezfqxVNFWhxIIwW5F1_x4VFIaYLkne1FfcBhYNZQ/exec";
const $=id=>document.getElementById(id),num=v=>parseInt(String(v).replace(/\D/g,''))||0,rp=n=>'Rp '+n.toLocaleString('id-ID');
const today=()=>new Date(Date.now()+252e5).toISOString().slice(0,10),hari=d=>new Date(d+'T00:00:00').toLocaleDateString('id-ID',{weekday:'long'});
const list=new Map();
const kurir=()=>Object.values(window.kurirData).filter(k=>k&&k.role==='kurir').map(k=>k.nama||k.username||'');
onValue(ref(db,'users'),s=>{window.kurirData=s.val()||{};if(document.activeElement===$('deposit-kurir'))saran()});

$('lg').onsubmit=async e=>{e.preventDefault();const u=$('u').value.trim().toLowerCase(),p=$('p').value.trim(),b=$('go');b.disabled=true;b.textContent='Memeriksa...';
 const cocok=x=>x&&(x.username||'').trim().toLowerCase()===u&&(x.password||'').trim()===p;
 try{const[a,m]=await Promise.all([get(ref(db,'loginadmin')),get(ref(db,'manajemen_sahabatku'))]);let s;
  if(cocok(a.val()))s={username:'admin',nama:'Super Admin',role:'owner',kategori:'Owner'};
  else{const f=Object.entries(m.val()||{}).find(([,x])=>cocok(x));if(f)s={id:f[0],username:f[1].username,nama:f[1].nama,role:'manajemen',kategori:f[1].kategori||'-'}}
  if(s){localStorage.setItem('sahabatku_session',JSON.stringify(s));$('p').value='';window.masuk()}else window.toast('Username atau password salah.')
 }catch{window.toast('Gagal terhubung. Periksa internet lalu coba lagi.')}
 b.disabled=false;b.textContent='Masuk'};

async function kirim(btn,action,payload,done){const t=btn.textContent;btn.disabled=true;btn.textContent='Mengirim...';
 try{await fetch(API+'?action='+action,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)});done();window.toast('Data terkirim.')}
 catch{window.toast('Gagal kirim. Periksa internet lalu coba lagi.')}
 btn.disabled=false;btn.textContent=t}
const fmt=e=>e.target.value=num(e.target.value)?num(e.target.value).toLocaleString('id-ID'):'';
$('order-amount').oninput=$('deposit-amount').oninput=fmt;
$('order-date').value=$('deposit-date').value=today();
($('deposit-date').onchange=()=>$('deposit-day').textContent=$('deposit-date').value?hari($('deposit-date').value):'')();
function draw(){$('d-kosong').classList.toggle('hidden',list.size>0);$('d-list').replaceChildren(...[...list].map(([n,a])=>{const li=document.createElement('li'),s=document.createElement('span'),r=document.createElement('span'),x=document.createElement('button');s.textContent=n;r.textContent=rp(a);x.textContent='Hapus';x.onclick=()=>{list.delete(n);draw()};r.append(x);li.append(s,r);return li}))}
const rapi=v=>v.trim().replace(/\s+/g,' ').toLowerCase();
function tambah(){const q=rapi($('deposit-kurir').value),n=kurir().find(k=>rapi(k)===q),a=num($('deposit-amount').value);
 if(!n)return window.toast('Pilih nama kurir dari daftar.');if(!a)return window.toast('Isi nominal deposit.');
 list.set(n,a);window.toast('Disimpan. Tekan Kirim deposit untuk mengirim.');$('deposit-kurir').value=$('deposit-amount').value='';draw();return true}
$('d-add').onclick=()=>tambah();
$('d-send').onclick=e=>{const btn=e.currentTarget,date=$('deposit-date').value;
 if(($('deposit-kurir').value.trim()||$('deposit-amount').value)&&!tambah())return;
 if(!date||!list.size)return window.toast('Isi tanggal, nama kurir, dan nominal.');
 kirim(btn,'saveDeposit',{date,day:hari(date),items:[...list].map(([nama,amount])=>({nama,amount})),timezone:'Asia/Jakarta'},()=>{list.clear();draw()})};
$('o-send').onclick=e=>{const date=$('order-date').value,amount=num($('order-amount').value);if(!date||!amount)return window.toast('Lengkapi data orderan.');
 kirim(e.currentTarget,'saveOrder',{date,amount},()=>$('order-amount').value='')};

const inp=$('deposit-kurir'),box=$('saran');
const el=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
function saran(){const q=inp.value.trim().toLowerCase(),hasil=[...new Set(kurir())].filter(n=>n.toLowerCase().includes(q)).sort((a,b)=>a.localeCompare(b));
 box.replaceChildren(...hasil.map(n=>{const b=el('button',''),t=el('span',''),i=q?n.toLowerCase().indexOf(q):-1;b.type='button';b.setAttribute('role','option');
  if(i<0)t.textContent=n;else t.append(n.slice(0,i),el('mark',n.slice(i,i+q.length)),n.slice(i+q.length));
  b.append(el('i',(n[0]||'?').toUpperCase()),t);b.onclick=()=>{inp.value=n;tutup();$('deposit-amount').focus()};return b}));
 if(!hasil.length)box.append(el('p','Nama kurir tidak ditemukan'));
 box.classList.remove('hidden')}
const tutup=()=>box.classList.add('hidden');
inp.onfocus=inp.oninput=saran;
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.ac'))tutup()});
inp.onkeydown=e=>{if(e.key==='Escape'||e.key==='Tab')tutup();if(e.key==='Enter'){e.preventDefault();box.querySelector('button')?.click()}};
