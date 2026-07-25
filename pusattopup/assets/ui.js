/* ===================== PusatTopUp — Shared UI ===================== */
document.documentElement.classList.add('dark'); // always night mode, no toggle

function renderNavbar(active){
  const db = getDB();
  const links = [
    ['index.html','Home'], ['robux.html','Robux'], ['gamepass.html','Gamepass'],
    ['item.html','Item'], ['cek-pesanan.html','Cek Pesanan'], ['faq.html','FAQ'], ['kontak.html','Kontak'],
  ];
  const el = document.createElement('header');
  el.className = 'navbar';
  el.innerHTML = `
    <div class="wrap navbar-inner">
      <a href="index.html" class="logo">${db.settings.logoImage ? `<img src="${db.settings.logoImage}" class="logo-mark" style="object-fit:cover;"/>` : `<span class="logo-mark">P</span>`}${escapeHtml(db.settings.logo)}</a>
      <nav class="nav-links">
        ${links.map(([href,label])=>`<a href="${href}" class="${active===href?'active':''}">${label}</a>`).join('')}
      </nav>
      <div class="nav-cta">
        <button class="menu-toggle" id="menuToggle">☰</button>
      </div>
    </div>
    <div class="mobile-menu" id="mobileMenu">
      ${links.map(([href,label])=>`<a href="${href}">${label}</a>`).join('')}
    </div>
  `;
  document.body.prepend(el);
  el.querySelector('#menuToggle').onclick = () => el.querySelector('#mobileMenu').classList.toggle('open');
}

function renderFooter(){
  const db = getDB();
  const el = document.createElement('footer');
  el.className = 'footer';
  el.innerHTML = `
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <div class="logo" style="margin-bottom:10px;">${db.settings.logoImage ? `<img src="${db.settings.logoImage}" class="logo-mark" style="object-fit:cover;"/>` : `<span class="logo-mark">P</span>`}${escapeHtml(db.settings.logo)}</div>
          <p style="font-size:13px;">${escapeHtml(db.settings.footerText)}</p>
        </div>
        <div>
          <h4>Layanan</h4>
          <div style="font-size:13px; display:flex; flex-direction:column; gap:8px;">
            <a href="robux.html">Top Up Robux</a><a href="gamepass.html">Gamepass</a><a href="item.html">Item Roblox</a>
          </div>
        </div>
        <div>
          <h4>Bantuan</h4>
          <div style="font-size:13px; display:flex; flex-direction:column; gap:8px;">
            <a href="faq.html">FAQ</a><a href="kontak.html">Kontak</a>
          </div>
        </div>
        <div>
          <h4>Kontak</h4>
          <div style="font-size:13px; display:flex; flex-direction:column; gap:8px;">
            <span>📱 ${escapeHtml(db.contact.whatsapp)}</span>
            <span>✉️ ${escapeHtml(db.contact.email)}</span>
          </div>
        </div>
      </div>
      <div class="bottom">© 2026 ${escapeHtml(db.settings.logo)}. Seluruh hak cipta dilindungi.</div>
    </div>
  `;
  document.body.appendChild(el);
}

/* ---------- Toast ---------- */
function toast(msg, type='info'){
  let wrap = document.querySelector('.toast-wrap');
  if(!wrap){ wrap = document.createElement('div'); wrap.className='toast-wrap'; document.body.appendChild(wrap); }
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  t.textContent = msg;
  wrap.appendChild(t);
  setTimeout(()=> t.remove(), 3200);
}

/* ---------- Modal ---------- */
function openModal({ title, bodyHTML, wide }){
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `
    <div class="modal-box ${wide?'wide':''}">
      <div class="modal-head"><h3>${title}</h3><button class="modal-close">✕</button></div>
      <div class="modal-body">${bodyHTML}</div>
    </div>`;
  document.body.appendChild(backdrop);
  const close = () => backdrop.remove();
  backdrop.querySelector('.modal-close').onclick = close;
  backdrop.addEventListener('mousedown', e=>{ if(e.target===backdrop) close(); });
  return { el: backdrop, close };
}

/* ---------- Popup (image only) ---------- */
function renderPopup(){
  const db = getDB();
  if(!db.popup.active || !db.popup.image) return;
  if(sessionStorage.getItem('ptu_popup_shown')) return;
  sessionStorage.setItem('ptu_popup_shown','1');
  setTimeout(()=>{
    const backdrop = document.createElement('div');
    backdrop.className = 'popup-backdrop';
    backdrop.innerHTML = `
      <div class="popup-box">
        <button class="popup-close">✕</button>
        <img src="${db.popup.image}" alt="Promo"/>
      </div>`;
    document.body.appendChild(backdrop);
    const close = (e)=>{ e.stopPropagation(); backdrop.remove(); };
    backdrop.querySelector('.popup-close').onclick = close;
    backdrop.querySelector('.popup-box').addEventListener('click', ()=>{ if(db.popup.link) window.location.href = db.popup.link; });
    backdrop.addEventListener('mousedown', e=>{ if(e.target===backdrop) backdrop.remove(); });
  }, 700);
}

/* ---------- AI Live Chat (real Claude API, with live order-lookup capability) ---------- */
function renderChatWidget(){
  const fab = document.createElement('button');
  fab.className = 'chat-fab'; fab.innerHTML = '💬';
  const panel = document.createElement('div');
  panel.className = 'chat-panel';
  panel.innerHTML = `
    <div class="chat-head">🤖 Asisten AI PusatTopUp</div>
    <div class="chat-body" id="chatBody">
      <div class="chat-msg bot">Halo! Aku asisten AI PusatTopUp. Tanya apa saja soal top up, pembayaran, atau kirim invoice/username buat cek status pesananmu ya 👋</div>
    </div>
    <div class="chat-input">
      <input type="text" id="chatInput" placeholder="Tulis pesan atau invoice/username..."/>
      <button id="chatSend">Kirim</button>
    </div>`;
  document.body.appendChild(fab); document.body.appendChild(panel);
  fab.onclick = () => panel.classList.toggle('open');

  const body = panel.querySelector('#chatBody');
  const input = panel.querySelector('#chatInput');
  const addMsg = (text, cls) => { const d=document.createElement('div'); d.className='chat-msg '+cls; d.textContent=text; body.appendChild(d); body.scrollTop = body.scrollHeight; };
  const history = []; // {role, content}

  function findOrderContext(message){
    const dbNow = getDB();
    const q = message.trim().toLowerCase();
    if(!q) return '';
    const matches = dbNow.orders.filter(o => o.id.toLowerCase().includes(q.replace(/\s+/g,'')) || (o.username||'').toLowerCase()===q || (q.length>=3 && (o.username||'').toLowerCase().includes(q)));
    if(matches.length===0) return '';
    return 'DATA PESANAN YANG COCOK DENGAN PESAN USER (gunakan ini untuk menjawab jika relevan, jangan mengarang data lain):\n' +
      matches.slice(0,5).map(o=>`- Invoice ${o.id} | Produk: ${o.product} | Username: ${o.username} | Status: ${o.status} | Nominal transfer: ${rupiah(o.payAmount||o.price)} | Tanggal: ${o.date}`).join('\n');
  }

  function fallbackAnswer(question){
    const dbNow = getDB();
    const q = question.toLowerCase();
    let best = null, bestScore = 0;
    dbNow.faqs.forEach(f=>{
      const words = f.q.toLowerCase().split(/\s+/).filter(w=>w.length>3);
      let score = words.filter(w=>q.includes(w)).length;
      if(score>bestScore){ bestScore=score; best=f; }
    });
    if(best && bestScore>0) return best.a;
    return 'Untuk bantuan lebih lanjut, silakan hubungi CS kami di WhatsApp ' + dbNow.contact.whatsapp + ' ya 😊';
  }

  async function callClaude(userMessage){
    const dbNow = getDB();
    const apiKey = dbNow.ai && dbNow.ai.apiKey;
    if(!apiKey) return fallbackAnswer(userMessage); // belum dikonfigurasi admin — fallback ke FAQ matching

    const faqText = dbNow.faqs.map(f=>`Q: ${f.q}\nA: ${f.a}`).join('\n\n');
    const orderContext = findOrderContext(userMessage);
    const systemPrompt = `Kamu adalah asisten customer service untuk ${dbNow.settings.logo}, situs top up Robux/Gamepass/Item. Jawab singkat, ramah, dan dalam Bahasa Indonesia. Gunakan info FAQ berikut sebagai referensi:\n\n${faqText}\n\nKontak CS: WhatsApp ${dbNow.contact.whatsapp}, Email ${dbNow.contact.email}.\n${orderContext ? '\n'+orderContext : ''}\n\nJika user menanyakan status pesanan dan datanya tersedia di atas, jawab langsung dari data itu. Jika tidak ada data yang cocok dan user menanyakan pesanan, minta mereka cek ulang invoice/username atau arahkan ke menu "Cek Pesanan". Jangan mengarang status pesanan.`;

    try{
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method:'POST',
        headers:{
          'Content-Type':'application/json',
          'x-api-key': apiKey,
          'anthropic-version':'2023-06-01',
          'anthropic-dangerous-direct-browser-access':'true',
        },
        body: JSON.stringify({
          model: dbNow.ai.model || 'claude-haiku-4-5-20251001',
          max_tokens: 400,
          system: systemPrompt,
          messages: [...history, { role:'user', content:userMessage }],
        })
      });
      const data = await res.json();
      if(data.error) throw new Error(data.error.message || 'API error');
      const text = (data.content||[]).map(c=>c.text||'').join('').trim();
      return text || fallbackAnswer(userMessage);
    }catch(err){
      console.warn('[Claude API] Gagal memanggil AI, fallback ke FAQ matching', err);
      return fallbackAnswer(userMessage);
    }
  }

  async function send(){
    const val = input.value.trim(); if(!val) return;
    addMsg(val,'user'); input.value='';
    history.push({ role:'user', content: val });
    addMsg('Mengetik...', 'bot');
    const typingEl = body.lastChild;
    const reply = await callClaude(val);
    typingEl.remove();
    addMsg(reply, 'bot');
    history.push({ role:'assistant', content: reply });
    if(history.length>16) history.splice(0, history.length-16); // batasi konteks
  }
  panel.querySelector('#chatSend').onclick = send;
  input.addEventListener('keydown', e=>{ if(e.key==='Enter') send(); });
}

/* ---------- Page bootstrap ---------- */
function bootstrapPage(activeHref){
  renderNavbar(activeHref);
  renderPopup();
  renderChatWidget();
  // footer appended by caller after main content, so call renderFooter() explicitly at bottom of page script
}

/* ---------- Game menu (Gamepass / Item landing pages) ---------- */
function renderGameMenu({ kind, title, sub }){
  const db = getDB();
  const games = (kind==='gamepass' ? db.gamepassGames : db.itemGames).filter(g=>g.active).sort((a,b)=>a.order-b.order);
  document.getElementById('main').innerHTML = `
    <section class="section" style="padding-top:40px;">
      <div class="wrap">
        <h2>${title}</h2>
        <p class="sub">${sub}</p>
        <div class="cat-grid" style="margin-top:0;">
          ${games.map(g=>`
            <a href="${kind}-options.html?game=${g.id}" class="cat-card">
              <img src="${g.image}" alt="${escapeHtml(g.name)}"/>
              <div class="cat-name">${escapeHtml(g.name)}</div>
            </a>`).join('')}
          ${games.length===0 ? `<p style="color:var(--muted);">Belum ada game tersedia.</p>` : ''}
        </div>
      </div>
    </section>`;
}

/* ---------- Method menu (Robux landing page) ---------- */
function renderMethodMenu(){
  const db = getDB();
  const methods = db.robuxMethods.filter(m=>m.active).sort((a,b)=>a.order-b.order);
  document.getElementById('main').innerHTML = `
    <section class="section" style="padding-top:40px;">
      <div class="wrap">
        <h2>Top Up Robux</h2>
        <p class="sub">Pilih metode top up yang paling sesuai untuk kamu.</p>
        <div class="cat-grid" style="margin-top:0;">
          ${methods.map(m=>`
            <a href="robux-options.html?method=${m.id}" class="cat-card">
              <img src="${m.image}" alt="${escapeHtml(m.name)}"/>
              <div class="cat-name">${escapeHtml(m.name)}</div>
            </a>`).join('')}
        </div>
      </div>
    </section>`;
}

/* ---------- Options page (product grid scoped to a game or method) ---------- */
function renderOptionsGrid({ backHref, headerImage, headerTitle, note, products, hrefBuilder }){
  document.getElementById('main').innerHTML = `
    <div class="wrap" style="padding:32px 0 60px;">
      <a href="${backHref}" class="pd-back">← Kembali</a>
      <div style="display:flex; align-items:center; gap:14px; margin-bottom:20px;">
        <img src="${headerImage}" alt="${escapeHtml(headerTitle)}" style="width:56px; height:56px; border-radius:12px; object-fit:cover; border:1px solid var(--border);"/>
        <h2 style="margin:0; text-align:left; font-size:22px;">${escapeHtml(headerTitle)}</h2>
      </div>
      ${note ? `<div class="method-note">🛈 ${escapeHtml(note)}</div>` : ''}
      <div class="prod-grid">
        ${products.map(p=>`
          <button class="prod-card" data-id="${p.id}">
            ${p.label?`<span class="ribbon ${p.label==='Hot'?'ribbon-hot':p.label==='Promo'?'ribbon-promo':'ribbon-best'}">${p.label}</span>`:''}
            <img src="${p.image}" alt="${escapeHtml(p.name)}"/>
            <div class="body"><div class="name">${escapeHtml(p.name)}</div><div class="price">${rupiah(p.price)}</div></div>
          </button>`).join('')}
        ${products.length===0 ? `<p style="color:var(--muted);">Belum ada produk tersedia.</p>` : ''}
      </div>
    </div>`;
  qsa('[data-id]').forEach(b=> b.onclick = () => { window.location.href = hrefBuilder(b.dataset.id); });
}

/* ================= Generic Admin CRUD ================= */
/**
 * mount: DOM element to render into
 * opts: { title, getList(db)->array, setList(db,newArray), fields:[{key,label,type,options,hideInTable}], onAfterSave }
 * type: text | number | textarea | checkbox | select | image
 */
function adminCrud(mount, opts){
  function draw(){
    const db = getDB();
    const list = opts.getList(db).slice().sort((a,b)=>(a.order||0)-(b.order||0));
    mount.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
        <h3 class="font-display" style="margin:0; font-size:17px;">${opts.title}</h3>
        <button class="btn btn-brand" id="crudAdd">+ Tambah</button>
      </div>
      <div style="overflow-x:auto; border:1px solid var(--border); border-radius:12px;">
        <table class="admin-table">
          <thead><tr>${opts.fields.filter(f=>!f.hideInTable).map(f=>`<th>${f.label}</th>`).join('')}<th></th></tr></thead>
          <tbody>
            ${list.length===0 ? `<tr><td colspan="10" style="text-align:center; color:var(--muted); padding:24px;">Belum ada data</td></tr>` : ''}
            ${list.map(item=>`
              <tr data-row="${item.id}">
                ${opts.fields.filter(f=>!f.hideInTable).map(f=>`<td>${cellValue(item,f)}</td>`).join('')}
                <td style="text-align:right; white-space:nowrap;">
                  <button class="btn btn-ghost" data-edit="${item.id}" style="padding:6px 10px; font-size:12px;">Edit</button>
                  <button class="btn btn-ghost" data-del="${item.id}" style="padding:6px 10px; font-size:12px; color:#f87171;">Hapus</button>
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
    mount.querySelector('#crudAdd').onclick = () => openForm(null);
    qsa('[data-edit]', mount).forEach(b=> b.onclick = () => openForm(list.find(i=>i.id===b.dataset.edit)));
    qsa('[data-del]', mount).forEach(b=> b.onclick = () => {
      updateDB(d=> opts.setList(d, opts.getList(d).filter(i=>i.id!==b.dataset.del)));
      logActivity('Menghapus item dari ' + opts.title);
      toast('Item dihapus','success'); draw();
    });
  }

  function cellValue(item,f){
    const v = item[f.key];
    if(f.type==='checkbox') return `<span class="pill ${v?'on':'off'}">${v?'Aktif':'Nonaktif'}</span>`;
    if(f.type==='number') return rupiah(v);
    if(f.type==='image') return v ? `<img src="${v}" style="width:34px;height:34px;border-radius:6px;object-fit:cover;"/>` : '-';
    if(f.type==='select-ref') { const opt=(f.refOptions()||[]).find(o=>o.value===v); return opt?escapeHtml(opt.label):'-'; }
    return escapeHtml(v||'-') ;
  }

  function openForm(item){
    const isNew = !item;
    const data = item ? {...item} : (() => { const blank={ id: uid(opts.idPrefix||'row'), order: (opts.getList(getDB()).length+1) }; opts.fields.forEach(f=> blank[f.key] = f.type==='checkbox' ? true : ''); return blank; })();
    const modal = openModal({ title:(isNew?'Tambah ':'Edit ')+opts.title, wide:false, bodyHTML:`<div id="crudFormBody"></div><button class="btn btn-brand" id="crudSave" style="width:100%; margin-top:6px;">Simpan</button>` });
    const body = modal.el.querySelector('#crudFormBody');
    body.innerHTML = opts.fields.map(f=>fieldHTML(f,data)).join('');
    wireField(body, opts.fields, data);
    modal.el.querySelector('#crudSave').onclick = () => {
      opts.fields.forEach(f=>{
        if(f.type==='image') return; // handled live via wireField
        const el = body.querySelector(`[data-k="${f.key}"]`);
        if(!el) return;
        if(f.type==='checkbox') data[f.key] = el.dataset.on==='1';
        else if(f.type==='number') data[f.key] = Number(el.value||0);
        else data[f.key] = el.value;
      });
      updateDB(d=>{
        const arr = opts.getList(d);
        const idx = arr.findIndex(i=>i.id===data.id);
        if(idx>=0) arr[idx] = data; else arr.push(data);
        opts.setList(d, arr);
      });
      logActivity((isNew?'Menambah':'Mengedit')+' item di '+opts.title);
      toast('Perubahan disimpan','success');
      modal.close(); draw();
      if(opts.onAfterSave) opts.onAfterSave();
    };
  }

  function fieldHTML(f,data){
    if(f.type==='checkbox'){
      return `<div style="margin-bottom:12px;"><label class="label">${f.label}</label>
        <button type="button" class="toggle ${data[f.key]?'on':''}" data-k="${f.key}" data-on="${data[f.key]?1:0}"><span class="dot"></span></button></div>`;
    }
    if(f.type==='textarea'){
      return `<div style="margin-bottom:12px;"><label class="label">${f.label}</label><textarea class="input" rows="3" data-k="${f.key}">${escapeHtml(data[f.key]||'')}</textarea></div>`;
    }
    if(f.type==='select'){
      return `<div style="margin-bottom:12px;"><label class="label">${f.label}</label><select class="input" data-k="${f.key}">${f.options.map(o=>`<option value="${o}" ${data[f.key]===o?'selected':''}>${o||'(tidak ada)'}</option>`).join('')}</select></div>`;
    }
    if(f.type==='select-ref'){
      const opts_ = f.refOptions();
      return `<div style="margin-bottom:12px;"><label class="label">${f.label}</label><select class="input" data-k="${f.key}">${opts_.map(o=>`<option value="${o.value}" ${data[f.key]===o.value?'selected':''}>${escapeHtml(o.label)}</option>`).join('')}</select></div>`;
    }
    if(f.type==='image'){
      return `<div style="margin-bottom:12px;"><label class="label">${f.label}</label>
        <div class="img-upload"><img data-preview="${f.key}" src="${data[f.key]||''}" onerror="this.style.visibility='hidden'"/>
        <input type="file" accept="image/*" data-imgfield="${f.key}"/></div></div>`;
    }
    return `<div style="margin-bottom:12px;"><label class="label">${f.label}</label><input class="input" type="${f.type==='number'?'number':'text'}" data-k="${f.key}" value="${escapeHtml(data[f.key]??'')}"/></div>`;
  }

  function wireField(body, fields, data){
    fields.forEach(f=>{
      if(f.type==='checkbox'){
        const btn = body.querySelector(`[data-k="${f.key}"]`);
        btn.onclick = () => { const on = btn.dataset.on==='1'; btn.dataset.on = on?'0':'1'; btn.classList.toggle('on', !on); };
      }
      if(f.type==='image'){
        const input = body.querySelector(`[data-imgfield="${f.key}"]`);
        input.onchange = async () => {
          if(input.files[0]){
            const url = await fileToDataURL(input.files[0]);
            data[f.key] = url;
            body.querySelector(`[data-preview="${f.key}"]`).src = url;
            body.querySelector(`[data-preview="${f.key}"]`).style.visibility = 'visible';
          }
        };
      }
    });
  }

  draw();
  return { refresh: draw };
}

/* ---------- Real notifications (Email via EmailJS, WhatsApp via Fonnte) ---------- */
async function sendOrderEmail(order){
  const db = getDB();
  const n = db.notif;
  if(!n.emailjsServiceId || !n.emailjsTemplateId || !n.emailjsPublicKey) return { sent:false, reason:'EmailJS belum dikonfigurasi di admin' };
  if(typeof emailjs === 'undefined') return { sent:false, reason:'Library EmailJS gagal dimuat' };
  try{
    await emailjs.send(n.emailjsServiceId, n.emailjsTemplateId, {
      to_email: order.email, invoice: order.id, product: order.product, amount: rupiah(order.payAmount||order.price), username: order.username,
    }, n.emailjsPublicKey);
    return { sent:true };
  }catch(err){ console.warn('[EmailJS] Gagal mengirim email', err); return { sent:false, reason: err.text || err.message || 'error tidak diketahui' }; }
}

async function sendOrderWhatsapp(order){
  const db = getDB();
  const n = db.notif;
  if(!n.fonnteToken) return { sent:false, reason:'Token Fonnte belum dikonfigurasi di admin' };
  try{
    const fd = new FormData();
    fd.append('target', order.whatsapp);
    fd.append('message', `Halo! Pesanan ${order.id} (${order.product}) sudah dibuat. Total transfer: ${rupiah(order.payAmount||order.price)}. Terima kasih sudah top up di PusatTopUp!`);
    const res = await fetch('https://api.fonnte.com/send', { method:'POST', headers:{ 'Authorization': n.fonnteToken }, body: fd });
    const data = await res.json();
    if(data.status===false) return { sent:false, reason: data.reason || 'Ditolak oleh Fonnte' };
    return { sent:true };
  }catch(err){ console.warn('[Fonnte] Gagal mengirim WhatsApp', err); return { sent:false, reason: err.message }; }
}

/* ---------- Checkout flow (used by product.html) ---------- */
function startCheckout({ product, methodFields, methodId, category }){
  const db = getDB();
  let step = 1;
  let qty = 1;
  let profile = null;
  let voucherApplied = null;
  let payMethod = db.paymentMethods.find(p=>p.active)?.name || 'QRIS';
  let lastOrderId = '';
  let lastPayAmount = 0;
  const formValues = {};
  if(methodFields) methodFields.forEach(f=>{ if(f.value!=null) formValues[f.key] = f.value; });

  function total(){ return Math.max(0, (product.price*qty) - (voucherApplied ? (voucherApplied.type==='%' ? product.price*qty*voucherApplied.discount/100 : voucherApplied.discount) : 0)); }
  let cachedPay = null;
  function getPayAmount(){
    if(!cachedPay || cachedPay.base !== total()) cachedPay = { base: total(), ...generateUniquePayAmount(total()) };
    return cachedPay;
  }

  function render(){
    let bodyHTML = '';
    if(step===1){
      bodyHTML = `
        ${methodFields && methodFields.length ? methodFields.map(f=>`
          <div style="margin-bottom:12px;">
            <label class="label">${f.label}</label>
            <input class="input" data-field="${f.key}" placeholder="${f.placeholder||''}" value="${formValues[f.key]||''}"/>
          </div>`).join('') : `
          <div style="margin-bottom:12px;">
            <label class="label">Username Roblox</label>
            <div style="display:flex; gap:8px;">
              <input class="input" id="unameInput" placeholder="Contoh: builderman" value="${formValues.username||''}"/>
              <button class="btn btn-brand" id="checkUname">Cek</button>
            </div>
          </div>
          <div id="profileBox"></div>
        `}
        <div style="margin-top:16px;">
          <button class="btn btn-brand" style="width:100%;" id="toStep2">Lanjutkan</button>
        </div>`;
    } else if(step===2){
      bodyHTML = `
        <div style="margin-bottom:12px;"><label class="label">Email</label><input class="input" id="emailInput" placeholder="nama@email.com" value="${formValues.email||''}"/></div>
        <div style="margin-bottom:12px;"><label class="label">Nomor WhatsApp</label><input class="input" id="waInput" placeholder="08xxxxxxxxxx" value="${formValues.wa||''}"/></div>
        <div style="margin-bottom:12px;"><label class="label">Kode Referral (opsional)</label><input class="input" id="refInput" placeholder="Kode referral" value="${formValues.ref||''}"/></div>
        <div style="margin-bottom:16px;"><label class="label">Voucher Diskon</label>
          <div style="display:flex; gap:8px;"><input class="input" id="voucherInput" placeholder="Kode voucher"/><button class="btn btn-ghost" id="applyVoucher">Pakai</button></div>
        </div>
        <div style="display:flex; gap:10px;"><button class="btn btn-ghost" style="flex:1;" id="back1">Kembali</button><button class="btn btn-brand" style="flex:1;" id="toStep3">Lanjutkan</button></div>`;
    } else if(step===3){
      const { code, payAmount } = getPayAmount();
      bodyHTML = `
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:8px; margin-bottom:16px;">
          ${db.paymentMethods.filter(p=>p.active).map(p=>`<button class="btn ${p.name===payMethod?'btn-brand':'btn-ghost'}" data-pay="${p.name}" style="justify-content:center;">${p.name}</button>`).join('')}
        </div>
        <div class="card" style="padding:14px; margin-bottom:16px; font-size:13px;">
          <div style="display:flex; justify-content:space-between; margin-bottom:6px;"><span style="color:var(--muted)">Produk</span><span>${escapeHtml(product.name)} x${qty}</span></div>
          <div style="display:flex; justify-content:space-between; margin-bottom:6px;"><span style="color:var(--muted)">Harga</span><span>${rupiah(product.price*qty)}</span></div>
          ${voucherApplied ? `<div style="display:flex; justify-content:space-between; margin-bottom:6px; color:#4ade80;"><span>Diskon</span><span>-${rupiah(product.price*qty - total())}</span></div>` : ''}
          <div style="display:flex; justify-content:space-between; margin-bottom:6px;"><span style="color:var(--muted)">Kode Unik</span><span>+${code}</span></div>
          <hr style="border-color:var(--border); margin:10px 0;"/>
          <div style="display:flex; justify-content:space-between; font-weight:800;"><span>Total Transfer</span><span>${rupiah(payAmount)}</span></div>
        </div>
        <p style="font-size:11.5px; color:var(--muted); margin-bottom:14px;">🛈 Transfer harus <b>tepat sampai 3 digit terakhir</b> (${rupiah(payAmount)}), supaya sistem otomatis mengenali pesananmu tanpa perlu menunggu verifikasi manual.</p>
        <div style="display:flex; gap:10px;"><button class="btn btn-ghost" style="flex:1;" id="back2">Kembali</button><button class="btn btn-brand" style="flex:1;" id="submitOrder">Buat Pesanan</button></div>`;
    } else if(step===4){
      const db2 = getDB();
      const tribe = db2.sociabuzz && db2.sociabuzz.tribeUrl;
      bodyHTML = `<div style="text-align:center; padding:10px;">
        <div style="font-size:44px; margin-bottom:10px;">🎉</div>
        <h4 class="font-display" style="margin:0 0 6px;">Pesanan Berhasil Dibuat!</h4>
        <p style="color:var(--muted); font-size:13.5px; margin-bottom:14px;">Transfer <b>sesuai nominal persis di bawah</b> (termasuk 3 digit kode unik) via Sociabuzz — sistem akan otomatis mengenali pesananmu tanpa perlu isi apapun secara manual.</p>
        <div class="card" style="padding:16px; margin-bottom:12px;">
          <div style="font-size:11px; color:var(--muted); margin-bottom:4px;">Jumlah yang harus ditransfer</div>
          <div class="font-mono" style="font-weight:800; font-size:22px; color:var(--brand);">${rupiah(lastPayAmount)}</div>
        </div>
        <div class="card" style="padding:10px 14px; margin-bottom:16px; display:flex; align-items:center; justify-content:space-between;">
          <span style="font-size:12px; color:var(--muted);">No. Invoice</span>
          <span class="font-mono" style="font-weight:700;" id="invCode">${lastOrderId}</span>
          <button class="btn btn-ghost" id="copyInv" style="font-size:11.5px; padding:6px 10px;">Salin</button>
        </div>
        ${tribe ? `<a href="${tribe}" target="_blank" class="btn btn-brand" style="width:100%; margin-bottom:10px;">Buka Halaman Pembayaran Sociabuzz</a>` : ''}
        <p style="font-size:11.5px; color:var(--muted); margin-bottom:10px;">NB: kalau pembayaran sudah terkonfirmasi, kamu bisa cek pesanan kapan saja di menu <b>Cek Pesanan</b> — masukkan nomor invoice atau username.</p>
        <button class="btn btn-ghost" style="width:100%;" id="doneBtn">Selesai</button>
      </div>`;
    }
    modal.el.querySelector('.modal-body').innerHTML = bodyHTML;
    wire();
  }

  function wire(){
    const b = modal.el.querySelector('.modal-body');
    if(step===1){
      if(methodFields && methodFields.length){
        b.querySelector('#toStep2').onclick = () => {
          let ok = true;
          methodFields.forEach(f=>{ const v = b.querySelector(`[data-field="${f.key}"]`).value.trim(); formValues[f.key]=v; if(!v) ok=false; });
          if(!ok){ toast('Lengkapi semua data terlebih dahulu','error'); return; }
          profile = { username: formValues[methodFields[0].key] || 'user' };
          step=2; render();
        };
      } else {
        const checkBtn = b.querySelector('#checkUname');
        if(checkBtn) checkBtn.onclick = async () => {
          const uname = b.querySelector('#unameInput').value.trim();
          if(!uname){ toast('Masukkan username Roblox','error'); return; }
          checkBtn.disabled = true;
          b.querySelector('#profileBox').innerHTML = `<div style="color:var(--muted); font-size:13px;">Mencari akun di Roblox...</div>`;
          try{
            profile = await robloxLookup(uname);
            formValues.username = profile.username;
            b.querySelector('#profileBox').innerHTML = `
              <div style="display:flex; gap:12px; align-items:center; background:var(--panel-2); border-radius:10px; padding:10px; margin-top:6px;">
                <img src="${profile.avatar}" style="width:48px; height:48px; border-radius:10px;"/>
                <div><div style="font-weight:700; font-size:13.5px;">${escapeHtml(profile.displayName)}</div><div style="color:var(--muted); font-size:11.5px;">@${escapeHtml(profile.username)} · ID ${profile.userId}</div></div>
              </div>`;
          }catch(err){
            profile = null;
            b.querySelector('#profileBox').innerHTML = `<div style="color:#f87171; font-size:12.5px; margin-top:6px;">${escapeHtml(err.message)}</div>`;
          }
          checkBtn.disabled = false;
        };
        b.querySelector('#toStep2').onclick = () => {
          if(!profile){ toast('Cek username Roblox terlebih dahulu','error'); return; }
          step=2; render();
        };
      }
    } else if(step===2){
      b.querySelector('#back1').onclick = () => { step=1; render(); };
      b.querySelector('#applyVoucher').onclick = () => {
        const code = b.querySelector('#voucherInput').value.trim().toLowerCase();
        const v = db.vouchers.find(v=>v.code.toLowerCase()===code && v.active);
        if(v){ voucherApplied=v; toast('Voucher diterapkan','success'); } else toast('Kode voucher tidak valid','error');
      };
      b.querySelector('#toStep3').onclick = () => {
        formValues.email = b.querySelector('#emailInput').value.trim();
        formValues.wa = b.querySelector('#waInput').value.trim();
        formValues.ref = b.querySelector('#refInput').value.trim();
        if(!formValues.email || !formValues.wa){ toast('Lengkapi email dan WhatsApp','error'); return; }
        step=3; render();
      };
    } else if(step===3){
      qsa('[data-pay]', b).forEach(btn=> btn.onclick = () => { payMethod = btn.dataset.pay; render(); });
      b.querySelector('#back2').onclick = () => { step=2; render(); };
      b.querySelector('#submitOrder').onclick = async () => {
        const { code, payAmount } = getPayAmount();
        const order = { id:'INV-'+uid().toUpperCase(), username: profile ? profile.username : '-', product: product.name + (methodId?` (${methodId})`:''), price: total(), uniqueCode: code, payAmount, status:'Menunggu Pembayaran', method: payMethod, date: new Date().toLocaleString('id-ID'), email: formValues.email, whatsapp: formValues.wa };
        lastOrderId = order.id;
        lastPayAmount = payAmount;
        updateDB(d=> d.orders.unshift(order));
        step=4; render();
        const [emailResult, waResult] = await Promise.all([ sendOrderEmail(order), sendOrderWhatsapp(order) ]);
        if(emailResult.sent) toast('📧 Email konfirmasi terkirim','success');
        else if(emailResult.reason) toast('Email tidak terkirim: '+emailResult.reason,'error');
        if(waResult.sent) toast('✅ WhatsApp konfirmasi terkirim','success');
        else if(waResult.reason) toast('WhatsApp tidak terkirim: '+waResult.reason,'error');
      };
    } else if(step===4){
      b.querySelector('#doneBtn').onclick = () => modal.close();
      const copyBtn = b.querySelector('#copyInv');
      if(copyBtn) copyBtn.onclick = () => { navigator.clipboard.writeText(lastOrderId); toast('Kode invoice disalin','success'); };
    }
  }

  const modal = openModal({ title:'Top Up — '+product.name, bodyHTML:'', wide:true });
  render();
}
