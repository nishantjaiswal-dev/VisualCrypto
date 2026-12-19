/* =========================================================
   NAVIGATION, QUICK JUMP & PROGRESS TRACKER
   ========================================================= */
const CATALOG = [
  // Pages / Units
  { id: 'foundations', type: 'page', group: 'Unit 1 · Foundations', title: 'Security Foundations', desc: 'CIA Triad, Attack Models, Dancing Men', icon: 'U1' },
  { id: 'keymgmt',     type: 'page', group: 'Unit 2 · Key Mgmt',    title: 'Key Management',       desc: 'Lifecycle, MITM, Shamir 3-Pass, Conference Keys', icon: 'U2' },
  { id: 'bitops',      type: 'page', group: 'Unit 3 · Bit Ops',     title: 'Bit-Level Components', desc: 'P-Box, S-Box, SPN, Confusion & Diffusion', icon: 'U3' },
  { id: 'modes',       type: 'page', group: 'Symmetric',            title: 'Block Cipher Modes',   desc: 'ECB, CBC, CTR, OFB, CFB, GCM', icon: 'MOD' },
  { id: 'attacks',     type: 'page', group: 'Attacks',              title: 'Attack Lab',           desc: 'Brute Force, Freq Analysis, Rainbow, Padding Oracle, Timing', icon: 'ATK' },
  { id: 'asymadv',     type: 'page', group: 'Unit 4 · Attacks',     title: 'Asymmetric Adv. Lab',  desc: 'Small Primes, Low-e, Common Modulus, ECDLP', icon: 'U4' },
  { id: 'hashadv',     type: 'page', group: 'Unit 5 · Hash & Auth', title: 'Hash & Auth Adv.',     desc: 'SHA-512, Birthday Paradox, DSA, Schnorr, CHAP, EAP', icon: 'U5' },
  { id: 'auth',        type: 'page', group: 'Protocols',            title: 'Auth Systems',         desc: 'TOTP, Kerberos, OAuth 2.0, MFA', icon: 'AUTH' },
  { id: 'quantum',     type: 'page', group: 'Quantum',              title: 'Quantum Crypto',       desc: 'BB84 QKD, Shor\'s Algorithm, NIST PQC', icon: 'QKD' },
  { id: 'frontiers',   type: 'page', group: 'Unit 6 · Frontiers',   title: 'Crypto Frontiers',     desc: 'Homomorphic, MPC, ZKP, Obfuscation, Shamir Secret Sharing', icon: 'U6' },
  { id: 'pki',         type: 'page', group: 'Protocols',            title: 'PKI & TLS',            desc: 'X.509 Certificate Chain, TLS 1.3 Handshake', icon: 'PKI' },
  // Simulator Algorithms (in sidebar order)
  { id: 'caesar',    type: 'sim', group: 'Classical',  title: 'Caesar Cipher',           desc: 'Shift substitution, brute force', icon: 'CSR' },
  { id: 'vigenere',  type: 'sim', group: 'Classical',  title: 'Vigenère Cipher',         desc: 'Polyalphabetic repeating key', icon: 'VIG' },
  { id: 'playfair',  type: 'sim', group: 'Classical',  title: 'Playfair Cipher',         desc: '5×5 digraph substitution', icon: 'PLY' },
  { id: 'hill',      type: 'sim', group: 'Classical',  title: 'Hill Cipher',             desc: 'Matrix multiplication mod 26', icon: 'HIL' },
  { id: 'railfence', type: 'sim', group: 'Classical',  title: 'Rail Fence Cipher',       desc: 'Zigzag transposition', icon: 'RLF' },
  { id: 'affine',    type: 'sim', group: 'Classical',  title: 'Affine Cipher',           desc: 'E(x) = (ax + b) mod 26', icon: 'AFF' },
  { id: 'columnar',  type: 'sim', group: 'Classical',  title: 'Columnar Transposition',  desc: 'Column key permutation', icon: 'COL' },
  { id: 'otp',       type: 'sim', group: 'Classical',  title: 'One-Time Pad',            desc: 'Vernam cipher, perfect secrecy', icon: 'OTP' },
  { id: 'aes',       type: 'sim', group: 'Symmetric',  title: 'AES-128',                 desc: '10 rounds, S-Box, Key Schedule', icon: 'AES' },
  { id: 'des',       type: 'sim', group: 'Symmetric',  title: 'DES',                     desc: '16-round Feistel, 56-bit key', icon: 'DES' },
  { id: 'chacha',    type: 'sim', group: 'Symmetric',  title: 'ChaCha20',                desc: 'ARX stream cipher, quarter-round', icon: 'CH20' },
  { id: 'feistel',   type: 'sim', group: 'Symmetric',  title: 'Feistel Network',         desc: 'Invertible round structure', icon: 'FST' },
  { id: 'xor',       type: 'sim', group: 'Symmetric',  title: 'XOR Visualizer',          desc: 'Bitwise XOR operations', icon: 'XOR' },
  { id: 'rsa',       type: 'sim', group: 'Asymmetric', title: 'RSA Cryptosystem',        desc: 'Keygen, encrypt, decrypt, sign', icon: 'RSA' },
  { id: 'elgamal',   type: 'sim', group: 'Asymmetric', title: 'ElGamal Cryptosystem',    desc: 'Discrete log probabilistic crypto', icon: 'ELG' },
  { id: 'rabin',     type: 'sim', group: 'Asymmetric', title: 'Rabin Cryptosystem',      desc: 'Squaring mod n, 4 roots', icon: 'RAB' },
  { id: 'ecc',       type: 'sim', group: 'Asymmetric', title: 'Elliptic Curve (ECC)',    desc: 'Real & F_p curves, point addition', icon: 'ECC' },
  { id: 'dh',        type: 'sim', group: 'Asymmetric', title: 'Diffie-Hellman',          desc: 'Key exchange & MITM demo', icon: 'DH' },
  { id: 'hash',      type: 'sim', group: 'Hash & MAC', title: 'SHA-256',                 desc: 'Digest, avalanche, comparison', icon: 'SHA' },
  { id: 'hmac',      type: 'sim', group: 'Hash & MAC', title: 'HMAC',                    desc: 'Keyed-hash message authentication', icon: 'HMAC' },
];

const TRACK_KEY = 'vc_progress_v1';
let trackState = { visited: [], recent: [], currentAlgo: 'caesar', currentPage: 'home' };

function loadTrackState() {
  try {
    const raw = localStorage.getItem(TRACK_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.visited)) trackState.visited = parsed.visited;
      if (Array.isArray(parsed.recent)) trackState.recent = parsed.recent;
    }
  } catch (_) {}
}

function saveTrackState() {
  try { localStorage.setItem(TRACK_KEY, JSON.stringify(trackState)); } catch (_) {}
}

function markExplored(type, id) {
  const key = `${type}:${id}`;
  if (type === 'page' && id === 'home') return;
  if (type === 'page' && id === 'sim') return;
  if (!trackState.visited.includes(key)) trackState.visited.push(key);
  trackState.recent = [key, ...trackState.recent.filter(k => k !== key)].slice(0, 6);
  saveTrackState();
  refreshTrackerUI();
}

function openCatalogItem(item) {
  if (!item) return;
  closeQuickJump();
  if (item.type === 'sim') goSim(item.id);
  else goPage(item.id);
}

function stepSim(delta) {
  const sims = CATALOG.filter(c => c.type === 'sim');
  const idx = sims.findIndex(s => s.id === trackState.currentAlgo);
  const next = sims[(idx + delta + sims.length) % sims.length];
  if (next) selAlgo(next.id);
}

function toggleSimSidebar(forceClose) {
  const sb = document.querySelector('#page-sim .sidebar');
  if (!sb) return;
  if (forceClose === true) sb.classList.remove('open');
  else sb.classList.toggle('open');
}

function filterSidebar(q) {
  const term = (q || '').trim().toLowerCase();
  const items = document.querySelectorAll('.sidebar .algo-item');
  items.forEach(el => {
    const id = el.id.replace('a-', '');
    const meta = CATALOG.find(c => c.type === 'sim' && c.id === id);
    const match = !term || el.textContent.toLowerCase().includes(term) || (meta && meta.desc.toLowerCase().includes(term));
    el.style.display = match ? '' : 'none';
  });
  document.querySelectorAll('.sidebar .grp-title').forEach(grp => {
    let sib = grp.nextElementSibling;
    let anyVisible = false;
    while (sib && !sib.classList.contains('grp-title')) {
      if (sib.classList.contains('algo-item') && sib.style.display !== 'none') anyVisible = true;
      sib = sib.nextElementSibling;
    }
    grp.style.display = anyVisible ? '' : 'none';
  });
}

function filterHomeCards(cat, btn) {
  if (btn) {
    btn.closest('.home-filters')?.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  const q = (document.getElementById('home-search')?.value || '').trim().toLowerCase();
  document.querySelectorAll('.modules-grid .mod-card').forEach(card => {
    const cardCat = card.getAttribute('data-cat') || 'all';
    const catOk = !cat || cat === 'all' || cardCat === cat;
    const textOk = !q || card.textContent.toLowerCase().includes(q);
    card.style.display = (catOk && textOk) ? '' : 'none';
  });
}

function getActiveHomeCat() {
  const active = document.querySelector('.home-filters .filter-pill.active');
  return active ? active.getAttribute('data-cat') : 'all';
}

function resetProgress() {
  trackState.visited = [];
  trackState.recent = [];
  saveTrackState();
  refreshTrackerUI();
}

function refreshTrackerUI() {
  const total = CATALOG.length;
  const done = trackState.visited.length;
  const pct = Math.round((done / total) * 100);

  const navProg = document.getElementById('nav-progress-txt');
  if (navProg) navProg.textContent = `${done}/${total}`;

  const homeTxt = document.getElementById('home-progress-txt');
  if (homeTxt) homeTxt.textContent = `${done} of ${total} topics explored (${pct}%)`;
  const homeFill = document.getElementById('home-progress-fill');
  if (homeFill) homeFill.style.width = `${pct}%`;

  // Recent pills on home
  const recentWrap = document.getElementById('home-recent');
  if (recentWrap) {
    if (trackState.recent.length === 0) {
      recentWrap.innerHTML = '<span style="color:var(--text3);font-size:11px;font-family:var(--mono);">No modules visited yet — pick a card below or press Ctrl+K to jump.</span>';
    } else {
      recentWrap.innerHTML = '<span style="color:var(--text3);font-size:10px;font-family:var(--mono);text-transform:uppercase;letter-spacing:.6px;">Recent:</span>' +
        trackState.recent.map(key => {
          const [t, id] = key.split(':');
          const item = CATALOG.find(c => c.type === t && c.id === id);
          if (!item) return '';
          return `<button class="recent-chip" onclick="openCatalogItem({type:'${item.type}',id:'${item.id}'})">${item.icon} ${item.title}</button>`;
        }).join('');
    }
  }

  // Mark visited sidebar items
  document.querySelectorAll('.sidebar .algo-item').forEach(el => {
    const id = el.id.replace('a-', '');
    el.classList.toggle('explored', trackState.visited.includes(`sim:${id}`));
  });

  // Mark visited home cards
  document.querySelectorAll('.modules-grid .mod-card').forEach(card => {
    const target = card.getAttribute('data-track');
    if (target) card.classList.toggle('explored', trackState.visited.includes(target));
  });

  // Update simulator breadcrumb
  const bc = document.getElementById('sim-breadcrumb');
  const item = CATALOG.find(c => c.type === 'sim' && c.id === trackState.currentAlgo);
  if (bc && item) {
    bc.innerHTML = `<span style="color:var(--text3);">Simulator</span> <span style="color:var(--text3);">›</span> <span style="color:var(--accent2);">${item.group}</span> <span style="color:var(--text3);">›</span> <span style="color:var(--accent);font-weight:700;">${item.title}</span>`;
  }
}

/* --- Quick Jump Modal (Ctrl+K) --- */
let qjSelected = 0;
let qjFiltered = CATALOG;

function openQuickJump() {
  const modal = document.getElementById('quick-jump-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  const inp = document.getElementById('qj-input');
  if (inp) { inp.value = ''; inp.focus(); }
  renderQuickJump('');
}

function closeQuickJump() {
  const modal = document.getElementById('quick-jump-modal');
  if (modal) modal.classList.add('hidden');
}

function renderQuickJump(q) {
  const term = (q || '').trim().toLowerCase();
  qjFiltered = CATALOG.filter(item =>
    !term ||
    item.title.toLowerCase().includes(term) ||
    item.group.toLowerCase().includes(term) ||
    item.desc.toLowerCase().includes(term)
  );
  qjSelected = 0;
  drawQuickJumpList();
}

function drawQuickJumpList() {
  const list = document.getElementById('qj-list');
  if (!list) return;
  if (qjFiltered.length === 0) {
    list.innerHTML = '<div style="padding:18px;text-align:center;color:var(--text3);font-family:var(--mono);font-size:12px;">No matching concepts or algorithms found.</div>';
    return;
  }
  list.innerHTML = qjFiltered.map((item, idx) => {
    const explored = trackState.visited.includes(`${item.type}:${item.id}`);
    return `<div class="qj-item${idx === qjSelected ? ' active' : ''}" onclick="openCatalogItem({type:'${item.type}',id:'${item.id}'})">
      <span class="qj-icon">${item.icon}</span>
      <div class="qj-meta">
        <div class="qj-title">${item.title} ${explored ? '<span class="qj-done">✓</span>' : ''}</div>
        <div class="qj-desc">${item.desc}</div>
      </div>
      <span class="qj-grp">${item.group}</span>
    </div>`;
  }).join('');
}

document.addEventListener('keydown', (e) => {
  const modal = document.getElementById('quick-jump-modal');
  const isOpen = modal && !modal.classList.contains('hidden');
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    isOpen ? closeQuickJump() : openQuickJump();
    return;
  }
  if (e.key === '/' && !isOpen && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
    e.preventDefault();
    openQuickJump();
    return;
  }
  if (!isOpen) return;
  if (e.key === 'Escape') { closeQuickJump(); return; }
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (qjFiltered.length) { qjSelected = (qjSelected + 1) % qjFiltered.length; drawQuickJumpList(); }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (qjFiltered.length) { qjSelected = (qjSelected - 1 + qjFiltered.length) % qjFiltered.length; drawQuickJumpList(); }
  } else if (e.key === 'Enter') {
    e.preventDefault();
    if (qjFiltered[qjSelected]) openCatalogItem(qjFiltered[qjSelected]);
  }
});

loadTrackState();
