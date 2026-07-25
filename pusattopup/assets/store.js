/* ===================== PusatTopUp — Shared Store ===================== */
const DB_KEY = 'ptu_db_v2';

const PLACEHOLDER = (label, color) => `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><rect width='300' height='300' fill='${color}'/><text x='50%' y='50%' font-family='Arial' font-size='22' fill='white' text-anchor='middle' dominant-baseline='middle'>${label}</text></svg>`
)}`;

function defaultDB(){
  return {
    settings: { logo:'PusatTopUp', logoImage:'', footerText:'Platform top up Roblox tercepat, teraman, dan termurah untuk gamer Indonesia.', favicon:'' },
    contact: { whatsapp:'0812-3456-7890', email:'cs@pusattopup.com', address:'Jakarta, Indonesia', ig:'@pusattopup', fb:'PusatTopUp', tiktok:'@pusattopup' },
    popup: { active:true, image: PLACEHOLDER('PROMO 10%', '2563EB'), link:'robux.html' },
    hero: { title:'Top Up Robux Termurah & Tercepat', subtitle:'Proses otomatis 24 jam, aman, dan terpercaya untuk semua kebutuhan Roblox kamu.', button:'Top Up Sekarang', image: PLACEHOLDER('HERO BANNER','1D4ED8') },
    categories: [
      { id:'cat-robux', name:'Robux', image: PLACEHOLDER('ROBUX','2563EB'), order:1, active:true, link:'robux.html' },
      { id:'cat-gamepass', name:'Gamepass', image: PLACEHOLDER('GAMEPASS','1D4ED8'), order:2, active:true, link:'gamepass.html' },
      { id:'cat-item', name:'Item', image: PLACEHOLDER('ITEM','0B0F19'), order:3, active:true, link:'item.html' },
    ],
    gamepassGames: [
      { id:'game-bloxfruits', name:'Blox Fruits', image: PLACEHOLDER('BLOX FRUITS','1D4ED8'), order:1, active:true },
      { id:'game-adoptme', name:'Adopt Me', image: PLACEHOLDER('ADOPT ME','1D4ED8'), order:2, active:true },
    ],
    itemGames: [
      { id:'game-mm2', name:'Murder Mystery 2', image: PLACEHOLDER('MM2','0B0F19'), order:1, active:true },
      { id:'game-petsimx', name:'Pet Sim X', image: PLACEHOLDER('PET SIM X','0B0F19'), order:2, active:true },
    ],
    robux: [
      { id:'rbx-50', name:'50 Robux', price:6000, image: PLACEHOLDER('50','2563EB'), active:true, order:1, label:'', description:'Robux akan otomatis masuk ke akun Roblox kamu melalui sistem Gamepass resmi.', panduan:'1) Pilih metode top up di atas. 2) Isi data sesuai metode. 3) Selesaikan pembayaran. 4) Robux otomatis masuk 1-10 menit.', minPembelian:1, estimasi:'1-10 Menit' },
      { id:'rbx-100', name:'100 Robux', price:12000, image: PLACEHOLDER('100','2563EB'), active:true, order:2, label:'', description:'Robux akan otomatis masuk ke akun Roblox kamu melalui sistem Gamepass resmi.', panduan:'1) Pilih metode top up di atas. 2) Isi data sesuai metode. 3) Selesaikan pembayaran. 4) Robux otomatis masuk 1-10 menit.', minPembelian:1, estimasi:'1-10 Menit' },
      { id:'rbx-200', name:'200 Robux', price:23000, image: PLACEHOLDER('200','2563EB'), active:true, order:3, label:'Best Seller', description:'Robux akan otomatis masuk ke akun Roblox kamu melalui sistem Gamepass resmi.', panduan:'1) Pilih metode top up di atas. 2) Isi data sesuai metode. 3) Selesaikan pembayaran. 4) Robux otomatis masuk 1-10 menit.', minPembelian:1, estimasi:'1-10 Menit' },
      { id:'rbx-400', name:'400 Robux', price:45000, image: PLACEHOLDER('400','2563EB'), active:true, order:4, label:'Promo', description:'Robux akan otomatis masuk ke akun Roblox kamu melalui sistem Gamepass resmi.', panduan:'1) Pilih metode top up di atas. 2) Isi data sesuai metode. 3) Selesaikan pembayaran. 4) Robux otomatis masuk 1-10 menit.', minPembelian:1, estimasi:'1-10 Menit' },
      { id:'rbx-800', name:'800 Robux', price:88000, image: PLACEHOLDER('800','2563EB'), active:true, order:5, label:'Hot', description:'Robux akan otomatis masuk ke akun Roblox kamu melalui sistem Gamepass resmi.', panduan:'1) Pilih metode top up di atas. 2) Isi data sesuai metode. 3) Selesaikan pembayaran. 4) Robux otomatis masuk 1-10 menit.', minPembelian:1, estimasi:'1-10 Menit' },
    ],
    gamepass: [
      { id:'gp-eagle', name:'Eagle (Permanent)', gameId:'game-bloxfruits', price:97500, image: PLACEHOLDER('EAGLE','1D4ED8'), active:true, order:1, label:'Hot', description:'Beli Gamepass Eagle Permanent via Gift untuk Blox Fruit hanya di PusatTopUp!', panduan:'1) Pastikan privasi "Who can gift you items" pada akun Robloxmu diatur ke "Everyone". 2) Masukkan username Roblox kamu. 3) Selesaikan pembayaran. 4) Gamepass dikirim otomatis via gift 5-10 menit.', minPembelian:1, estimasi:'5-10 Menit' },
      { id:'gp-vip', name:'VIP Server', gameId:'game-adoptme', price:35000, image: PLACEHOLDER('VIP','1D4ED8'), active:true, order:2, label:'', description:'Akses VIP Server privat selama 1 bulan penuh.', panduan:'1) Masukkan username Roblox kamu. 2) Selesaikan pembayaran. 3) Link VIP Server dikirim ke WhatsApp kamu.', minPembelian:1, estimasi:'5-10 Menit' },
    ],
    item: [
      { id:'itm-knife', name:'Godly Knife Bundle', gameId:'game-mm2', price:50000, image: PLACEHOLDER('KNIFE','0B0F19'), active:true, order:1, label:'Promo', description:'Paket 5 pisau Godly random, dikirim via trade in-game.', panduan:'1) Masukkan username Roblox kamu. 2) Selesaikan pembayaran. 3) Kami akan trade item ke akunmu 5-15 menit.', minPembelian:1, estimasi:'5-15 Menit' },
      { id:'itm-pet', name:'Huge Pet', gameId:'game-petsimx', price:120000, image: PLACEHOLDER('PET','0B0F19'), active:true, order:2, label:'', description:'1x Huge Pet pilihan, dikirim via trade in-game.', panduan:'1) Masukkan username Roblox kamu. 2) Selesaikan pembayaran. 3) Kami akan trade item ke akunmu 5-15 menit.', minPembelian:1, estimasi:'5-15 Menit' },
    ],
    robuxMethods: [
      { id:'username', name:'Via Username', image: PLACEHOLDER('USERNAME','2563EB'), active:true, order:1, note:'Metode paling aman & direkomendasikan. Robux dikirim lewat Gamepass resmi, tanpa perlu password.', fields:[ {key:'username', label:'Username Roblox', type:'text', placeholder:'Contoh: builderman'} ] },
      { id:'gamepass', name:'Via Gamepass', image: PLACEHOLDER('GAMEPASS','1D4ED8'), active:true, order:2, note:'Cocok untuk kamu yang sudah familiar membuat Gamepass sendiri di Roblox Studio.', fields:[ {key:'gamepassLink', label:'Link Gamepass Kamu', type:'text', placeholder:'https://www.roblox.com/game-pass/...'} ] },
      { id:'redeem', name:'Via Redeem Code', image: PLACEHOLDER('REDEEM','0B0F19'), active:true, order:3, note:'Masukkan kode voucher Robux yang kamu miliki.', fields:[ {key:'redeemCode', label:'Kode Redeem', type:'text', placeholder:'Masukkan kode redeem'} ] },
      { id:'login', name:'Via Login', image: PLACEHOLDER('LOGIN','1D4ED8'), active:true, order:4, note:'Hubungkan akun Roblox kamu secara resmi. Kami TIDAK PERNAH meminta password Roblox kamu.', fields:[] },
    ],
    vouchers: [
      { id:'v1', code:'WELCOME10', discount:10, type:'%', expired:'2026-12-31', active:true },
      { id:'v2', code:'HEMAT5K', discount:5000, type:'Rp', expired:'2026-09-30', active:true },
    ],
    referrals: [ { id:'r1', code:'AGUS10', discount:5, expired:'2026-12-31', uses:132, active:true } ],
    faqs: [
      { id:'f1', q:'Berapa lama proses top up?', a:'Robux otomatis diproses dalam 1-10 menit setelah pembayaran dikonfirmasi. Gamepass dan Item diproses manual maksimal 30 menit.' },
      { id:'f2', q:'Apakah aman menggunakan akun Roblox saya?', a:'Kami tidak pernah meminta password Roblox. Top up Robux menggunakan sistem Gamepass resmi, dan Gamepass/Item dikirim melalui trading in-game.' },
      { id:'f3', q:'Metode pembayaran apa saja yang tersedia?', a:'QRIS, DANA, OVO, GoPay, ShopeePay, Transfer Bank, dan Virtual Account dari berbagai bank.' },
      { id:'f4', q:'Bagaimana jika pesanan gagal?', a:'Dana akan otomatis di-refund ke metode pembayaran asal dalam 1x24 jam, atau hubungi CS kami di halaman Kontak.' },
    ],
    testimonials: [
      { name:'Dimas P.', text:'Robux masuk cuma 2 menit, harga juga paling murah dibanding web lain!', rating:5 },
      { name:'Nabila R.', text:'Pertama kali agak ragu, tapi ternyata prosesnya cepat dan CS-nya responsif.', rating:5 },
      { name:'Kevin T.', text:'Sudah langganan top up gamepass di sini, gak pernah gagal.', rating:4 },
    ],
    paymentMethods: [
      {id:'qris',name:'QRIS',active:true},{id:'dana',name:'DANA',active:true},{id:'ovo',name:'OVO',active:true},
      {id:'gopay',name:'GoPay',active:true},{id:'shopeepay',name:'ShopeePay',active:true},
      {id:'bank',name:'Transfer Bank',active:true},{id:'va',name:'Virtual Account',active:false},
    ],
    sociabuzz: { webhookUrl:'https://pusattopup-fa5aa-default-rtdb.firebaseio.com/webhook/sociabuzz.json', webhookToken:'sb_wh_' + Math.random().toString(36).slice(2,18), tribeUrl:'https://sociabuzz.com/namamu' },
    notif: { emailjsServiceId:'', emailjsTemplateId:'', emailjsPublicKey:'', fonnteToken:'' },
    ai: { apiKey:'', model:'claude-haiku-4-5-20251001' },
    orders: [],
    customStatuses: ['Menunggu Pembayaran','Diproses','Berhasil','Gagal','Refund'],
    admins: [ { id:'admin-1', username:'admin', password:'123445', role:'Super Admin', gmail:'admin@pusattopup.com', whatsapp:'081200000000' } ],
    activityLog: [],
    session: { admin: null },
  };
}

function loadDB(){
  try{
    const raw = localStorage.getItem(DB_KEY);
    if(!raw) { const d = defaultDB(); saveDB(d); return d; }
    const parsed = JSON.parse(raw);
    // merge in any new default keys for forward-compat
    return Object.assign(defaultDB(), parsed);
  }catch(e){ const d = defaultDB(); saveDB(d); return d; }
}
function saveDB(db){ localStorage.setItem(DB_KEY, JSON.stringify(db)); pushToFirebase(db); }
function getDB(){ return loadDB(); }
function updateDB(mutator){ const db = loadDB(); mutator(db); saveDB(db); return db; }
function resetDB(){ localStorage.removeItem(DB_KEY); return loadDB(); }

/* ---------- Firebase Realtime Database sync (shared cross-device backend) ---------- */
const FIREBASE_URL = 'https://pusattopup-fa5aa-default-rtdb.firebaseio.com';
const FIREBASE_NODE = 'ptu_db';

function pushToFirebase(db){
  // session (admin login state) stays device-local only — never synced
  const { session, ...toSync } = db;
  return fetch(`${FIREBASE_URL}/${FIREBASE_NODE}.json`, {
    method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(toSync)
  }).catch(err => console.warn('[Firebase] Gagal menyimpan ke database. Cek Rules Firebase kamu (harus mengizinkan write).', err));
}

async function syncFromFirebase(){
  try{
    const res = await fetch(`${FIREBASE_URL}/${FIREBASE_NODE}.json`);
    if(!res.ok) throw new Error('HTTP ' + res.status);
    const remote = await res.json();
    const localSession = loadDB().session; // keep this device's own login state
    if(remote){
      localStorage.setItem(DB_KEY, JSON.stringify(Object.assign(defaultDB(), remote, { session: localSession })));
    } else {
      // Belum ada data di Firebase — kirim data awal (default/lokal) supaya database terisi
      const local = loadDB();
      await pushToFirebase(local);
    }
  }catch(err){
    console.warn('[Firebase] Tidak bisa sinkron, memakai data lokal sementara.', err);
  }
}

function logActivity(msg){
  updateDB(db=>{ db.activityLog.unshift({ msg, time:new Date().toLocaleString('id-ID') }); db.activityLog = db.activityLog.slice(0,80); });
}

async function fetchSociabuzzEvents(){
  try{
    const res = await fetch(`${FIREBASE_URL}/webhook/sociabuzz.json`);
    if(!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if(!data) return [];
    return Object.entries(data).map(([key,val])=>({ key, raw: val })).sort((a,b)=> (b.raw && b.raw._receivedAt||0) - (a.raw && a.raw._receivedAt||0));
  }catch(err){ console.warn('[Firebase] Gagal mengambil log webhook Sociabuzz', err); return null; }
}
function extractInvoiceCode(payload){
  const strings = [];
  (function walk(v){ if(v==null) return; if(typeof v==='string') strings.push(v); else if(typeof v==='object') Object.values(v).forEach(walk); })(payload);
  const joined = strings.join(' ');
  const m = joined.match(/INV-[A-Z0-9]+/i);
  return m ? m[0].toUpperCase() : null;
}
function extractAmounts(payload){
  const nums = [];
  (function walk(v){ if(v==null) return; if(typeof v==='number') nums.push(v); else if(typeof v==='string' && /^\d+$/.test(v.trim())) nums.push(Number(v)); else if(typeof v==='object') Object.values(v).forEach(walk); })(payload);
  return nums;
}
function generateUniquePayAmount(baseAmount){
  const db = getDB();
  const taken = new Set(db.orders.filter(o=>o.status!=='Berhasil' && o.status!=='Gagal').map(o=>o.payAmount));
  let attempts = 0;
  while(attempts < 50){
    const code = 100 + Math.floor(Math.random()*900); // 100-999
    const candidate = baseAmount + code;
    if(!taken.has(candidate)) return { code, payAmount: candidate };
    attempts++;
  }
  return { code: 0, payAmount: baseAmount };
}

function deleteFirebaseWebhookEvent(key){
  return fetch(`${FIREBASE_URL}/webhook/sociabuzz/${key}.json`, { method:'DELETE' })
    .catch(err => console.warn('[Firebase] Gagal menghapus event webhook', err));
}

async function robloxLookup(username){
  const uname = username.trim();
  if(!uname) throw new Error('Masukkan username terlebih dahulu');
  try{
    const res = await fetch('https://users.roproxy.com/v1/usernames/users', {
      method:'POST', headers:{ 'Content-Type':'application/json' },
      body: JSON.stringify({ usernames:[uname], excludeBannedUsers:true })
    });
    if(!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if(!data.data || data.data.length===0) throw new Error('Username Roblox tidak ditemukan');
    const user = data.data[0];
    let avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=2563EB&color=fff&bold=true&size=150&rounded=true`;
    try{
      const thumbRes = await fetch(`https://thumbnails.roproxy.com/v1/users/avatar-headshot?userIds=${user.id}&size=150x150&format=Png&isCircular=false`);
      const thumbData = await thumbRes.json();
      if(thumbData.data && thumbData.data[0] && thumbData.data[0].imageUrl) avatar = thumbData.data[0].imageUrl;
    }catch(e){ /* fallback avatar sudah disiapkan di atas */ }
    return { userId:user.id, username:user.name, displayName:user.displayName||user.name, avatar };
  }catch(err){
    throw new Error('Gagal mengambil data dari Roblox. Pastikan username benar, atau coba lagi (proxy publik roproxy.com kadang tidak stabil).');
  }
}

/* ---------- helpers ---------- */
const rupiah = n => 'Rp' + Number(n||0).toLocaleString('id-ID');
const uid = (p='id') => p + '-' + Math.random().toString(36).slice(2,9);
const qs = (sel,root=document) => root.querySelector(sel);
const qsa = (sel,root=document) => Array.from(root.querySelectorAll(sel));
const params = () => new URLSearchParams(window.location.search);
function fileToDataURL(file){ return new Promise((res,rej)=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.onerror=rej; r.readAsDataURL(file); }); }
function escapeHtml(s){ return String(s==null?'':s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
