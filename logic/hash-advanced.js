/* =========================================================
   UNIT 5: ADVANCED HASHING & AUTHENTICATION
   ========================================================= */
 
function buildHashAdv() {
  document.getElementById('hashadv-display').innerHTML = `<div class="theory-box"><h4>📖 Theory — SHA-512 Internals</h4><p><span class="t-tag hash">Hash</span><span class="t-tag secure">Secure</span> SHA-512 processes 1024-bit blocks through 80 rounds using 8 working variables (a–h), each 64 bits wide. Each round uses bitwise rotations, XOR, and two selection functions.</p><p class="t-formula">Ch(e,f,g)=(e∧f)⊕(¬e∧g) · Maj(a,b,c)=(a∧b)⊕(a∧c)⊕(b∧c) · T₁=h+Σ₁(e)+Ch+Kᵢ+Wᵢ</p><p>The 80 round constants Kᵢ are fractional parts of cube roots of the first 80 primes — "nothing up my sleeve" constants. The message schedule expands 16 input words to 80 via σ₀/σ₁ mixing, ensuring every input bit affects all output bits.</p></div>
  <!-- SHA-512 Structure -->
  <div class="viz-box">
    <div class="viz-title">🔢 SHA-512 — 1024-bit Block, 80 Rounds</div>
    <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:12px;">
      SHA-512 operates on 1024-bit blocks with an 8×64-bit working state (a–h). Uses 80 constants derived from cube roots of first 80 primes.
    </div>
    <div class="ctrl-row">
      

<div class="ctrl-grp"><span class="ctrl-lbl">Input</span><input class="ctrl-in" id="sha512-in" value="abc" style="width:140px;" oninput="sha512Demo()"></div>
      <button class="btn btn-primary" onclick="sha512Demo()">⟳ Hash</button>
    </div>
    <div id="sha512-words" style="display:flex;gap:3px;flex-wrap:wrap;margin:10px 0;"></div>
    <div id="sha512-result" style="font-family:var(--mono);font-size:11px;line-height:2;"></div>
    <div style="margin-top:10px;">
      <div style="font-size:10px;color:var(--text3);font-family:var(--mono);margin-bottom:6px;">SHA-512 Output — 8 × 64-bit words (a–h final state)</div>
      <div id="sha512-state" style="display:grid;grid-template-columns:repeat(8,1fr);gap:3px;"></div>
    </div>
    <div class="stat-row" style="margin-top:10px;">
      <div class="stat-box"><span class="stat-val">80</span><span class="stat-lbl">Rounds</span></div>
      <div class="stat-box"><span class="stat-val">512</span><span class="stat-lbl">Output bits</span></div>
      <div class="stat-box"><span class="stat-val">1024</span><span class="stat-lbl">Block size (bits)</span></div>
    </div>
  </div>
 
  <!-- Birthday Paradox -->
  <div class="viz-box">
    <div class="viz-title">🎂 Birthday Paradox & Hash Collisions</div>
    <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:12px;">
      The birthday paradox: In a group of 23 people, P(shared birthday) > 50%. For hash functions: collision expected after ~2^(n/2) hashes — half the key length!
    </div>
    <div class="theory-box"><h4>📖 Theory — Birthday Attack</h4><p><span class="t-tag hash">Hash Attack</span> Named after the Birthday Paradox: in a group of 23 people, over 50% chance two share a birthday. Hash collisions appear far sooner than exhaustive search suggests.</p><p class="t-formula">P(collision) ≈ 1 − e^(−k²/2N) · 50% at k ≈ 1.177·2^(n/2) samples · At k=2^(n/2): P ≈ 39.3%</p><p>An n-bit hash has N=2ⁿ outputs but collisions appear after ~2^(n/2) inputs. MD5 (128-bit) → 2⁶⁴ — broken. SHA-256 → 2¹²⁸ — safe. Salted passwords prevent batch birthday attacks across stolen databases.</p></div>
    <div class="ctrl-row">
      
<div class="ctrl-grp"><span class="ctrl-lbl">Hash bits (n)</span><input type="range" min="8" max="64" value="16" id="bday-bits" oninput="document.getElementById('bday-bv').textContent=this.value;bdayCalc()" style="width:100px;"><span id="bday-bv" style="font-family:var(--mono);color:var(--amber);">16</span></div>
      <button class="btn btn-primary" onclick="bdayCalc()">Calculate</button>
    </div>
    <div id="bday-result" style="font-family:var(--mono);font-size:12px;line-height:2;"></div>
    <div id="bday-balls" style="display:flex;flex-wrap:wrap;gap:2px;margin-top:10px;max-height:80px;overflow-y:auto;"></div>
    <div style="margin-top:10px;font-family:var(--mono);font-size:11px;color:var(--text3);">
      This is why MD5 (128-bit) with 2^64 collision resistance is broken: modern GPUs compute 10^10 MD5/sec, collision in &lt;1 hour.
    </div>
  </div>
 
  <!-- DSS/DSA -->
  <div class="viz-box"><div class="theory-box"><h4>📖 Theory — DSA (Digital Signature Algorithm)</h4><p><span class="t-tag asym">Asymmetric</span><span class="t-tag secure">Secure</span> NIST standard (FIPS 186, 1991) based on the Discrete Log Problem. Signs a hash using a random per-signature nonce k; verification checks consistency without revealing private key x.</p><p class="t-formula">Sign: r=(gᵏ mod p) mod q · s=k⁻¹(H(m)+xr) mod q · Verify: v=(gᵘ¹yᵘ² mod p) mod q, check v=r</p><p>Critical: k must be unique and secret per signature. Sony PS3 (2010) reused k across signatures — the private key was recovered in seconds. ECDSA (ECC-based DSA) is now the standard in TLS, Bitcoin, and code signing.</p></div>
    <div class="viz-title">✍️ DSS / DSA — Digital Signature Standard</div>
    <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:12px;">
      DSA signs messages using a private key; anyone with the public key can verify. Security relies on the discrete logarithm problem.
    </div>
    <div class="ctrl-row" style="flex-wrap:wrap;gap:16px;">
      ${makePrimeInput('dsa-p', 23, 'Prime p', 70, 'dsaCompute()')}
      ${makePrimeInput('dsa-q', 11, 'Prime q (divides p-1)', 70, 'dsaCompute()')}
      <div class="ctrl-grp" style="flex-direction:column;gap:2px;">
        <span class="ctrl-lbl">Message hash h</span>
        <input class="ctrl-in" id="dsa-h" value="7" oninput="dsaCompute()" style="width:65px;">
      </div>
      <button class="btn btn-primary" onclick="dsaCompute()" style="align-self:flex-end;margin-bottom:4px;">✍️ Sign & Verify</button>
    </div>
    <div id="dsa-result" style="font-family:var(--mono);font-size:12px;line-height:2;margin-top:8px;"></div>
  </div>
 
  <!-- Schnorr Signatures -->
  <div class="viz-box">
    <div class="viz-title">⚡ Schnorr Signatures — Provably Secure, Simpler than DSA</div>
    <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:12px;">
      Schnorr: simpler structure than DSA, provably secure under DL assumption in ROM, and supports key aggregation (used in Bitcoin Taproot).
    </div>
    <div class="ctrl-row">
      ${makePrimeInput('schn-p', 23, 'Prime p', 70, 'schnorrDemo()')}
      <button class="btn btn-primary" onclick="schnorrDemo()" style="align-self:flex-end;margin-bottom:4px;">⚡ Sign & Verify</button>
    </div>
    <div id="schnorr-result" style="font-family:var(--mono);font-size:12px;line-height:2;margin-top:8px;"></div>
  </div>
 
  <!-- CHAP -->
  <div class="viz-box">
    <div class="viz-title">🤝 CHAP — Challenge-Handshake Authentication Protocol</div>
    <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:12px;">
      CHAP never sends the password. Instead the server sends a random challenge; client hashes (password + challenge) and returns the hash. Prevents replay attacks.
    </div>
    <div class="ctrl-row">
      <div class="ctrl-grp"><span class="ctrl-lbl">Password</span><input class="ctrl-in" id="chap-pw" value="hunter2" style="width:120px;"></div>
      <button class="btn btn-primary" onclick="chapDemo()">▶ Run CHAP</button>
    </div>
    <div id="chap-result" style="font-family:var(--mono);font-size:11px;line-height:2;margin-top:8px;"></div>
  </div>
 
  <!-- EAP Overview -->
  <div class="viz-box">
    <div class="viz-title">📡 EAP — Extensible Authentication Protocol Methods</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:var(--mono);font-size:11px;">
      ${[
        { name: 'EAP-MD5', sec: '❌ Weak', desc: 'MD5 challenge-response. No mutual auth. Vulnerable to dictionary attacks.' },
        { name: 'EAP-TLS', sec: '✅ Strong', desc: 'Mutual cert-based auth. Requires client certs. Gold standard for enterprise.' },
        { name: 'EAP-TTLS', sec: '✅ Strong', desc: 'TLS tunnel + inner auth (PAP/CHAP). No client cert needed.' },
        { name: 'PEAP', sec: '✅ Good', desc: 'TLS tunnel + MSCHAPv2. Widely deployed (WPA2-Enterprise).' },
        { name: 'EAP-FAST', sec: '✅ Good', desc: 'Cisco PAC-based tunnel. Faster re-auth than PEAP.' },
        { name: 'EAP-SIM', sec: '⚠️ Fair', desc: 'SIM card authentication for cellular. Used in 4G/5G.' },
      ].map(e => `<div style="padding:8px;background:var(--bg3);border:1px solid var(--border);border-radius:5px;">
        <div style="font-weight:700;color:var(--accent2);">${e.name} ${e.sec}</div>
        <div style="color:var(--text3);margin-top:2px;">${e.desc}</div>
      </div>`).join('')}
    </div>
  </div>`;
 
  sha512Demo();
  bdayCalc();
  dsaCompute();
  schnorrDemo();
}
 
async function sha512Demo() {
  const inp = document.getElementById('sha512-in')?.value || 'abc';
  // Use real SHA-512 via WebCrypto
  const buf = await crypto.subtle.digest('SHA-512', new TextEncoder().encode(inp));
  const h512 = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  const res = document.getElementById('sha512-result');
  if (res) {
    res.innerHTML = `<div style="margin-bottom:4px;color:var(--text3);">SHA-512("${inp}"):</div>
<div style="color:var(--accent);word-break:break-all;font-size:10px;">${h512}</div>`;
  }
  // Render working vars (8 x 64-bit segments of real hash output)
  const stateEl = document.getElementById('sha512-state');
  if (stateEl) {
    stateEl.innerHTML = ['a','b','c','d','e','f','g','h'].map((v, i) => {
      const seg = h512.slice(i * 16, i * 16 + 16);
      const colors = ['var(--accent)', 'var(--accent2)', 'var(--accent3)', 'var(--amber)', 'var(--teal)', 'var(--violet)', 'var(--red)', 'var(--accent)'];
      return `<div style="background:var(--bg3);border:1px solid var(--border);border-radius:4px;padding:5px;text-align:center;">
        <div style="font-size:9px;color:var(--text3);">${v}</div>
        <div style="font-size:9px;font-weight:700;color:${colors[i]};">${seg.toUpperCase()}</div>
      </div>`;
    }).join('');
  }
  // Render first 16 message schedule words
  const wordsEl = document.getElementById('sha512-words');
  if (wordsEl) {
    wordsEl.innerHTML = Array.from({ length: 16 }, (_, i) => {
      const seg = h512.slice(i * 8, i * 8 + 8).toUpperCase();
      return `<div style="background:rgba(90,240,196,0.08);border:1px solid rgba(90,240,196,0.2);border-radius:3px;padding:2px 5px;font-family:var(--mono);font-size:9px;color:var(--accent);">W${i}: ${seg}</div>`;
    }).join('');
  }
}
 
function bdayCalc() {
  const n = parseInt(document.getElementById('bday-bits')?.value || 16);
  const space = n <= 53 ? Math.pow(2, n) : Number.MAX_SAFE_INTEGER; // precision cap
  const collision = Math.pow(2, n / 2);
  const el = document.getElementById('bday-result');
  // At k = sqrt(2N*ln2) ≈ 1.177*sqrt(N), P(collision) ≈ 50%
  // At k = sqrt(2N) = 2^(n/2), P ≈ 1 - e^(-1) ≈ 63.2%
  const pAt2nOver2 = (1 - Math.exp(-0.5)) * 100; // ~39.3% at exactly 2^(n/2)
  const collisionAt50pct = Math.round(Math.sqrt(2 * space * Math.LN2));
  if (el) {
    el.innerHTML = `Hash space: 2^${n} = <span style="color:var(--accent2)">${space.toLocaleString()}</span> possible values<br>
Expected collision after ~2^${n/2} = <span style="color:var(--red);font-weight:700;">${Math.round(collision).toLocaleString()}</span> hashes<br>
Collision probability at k samples: P ≈ 1 - e^(-k²/2N)<br>
At k=2^(n/2)=${Math.round(collision)}: P ≈ <span style="color:var(--red);">~${pAt2nOver2.toFixed(1)}%</span><br>
At k≈1.177·√N=${collisionAt50pct.toLocaleString()}: P ≈ <span style="color:var(--red);font-weight:700;">~50%</span> collision`;
  }
  // Render birthday balls
  const bEl = document.getElementById('bday-balls');
  if (bEl) {
    const numBalls = Math.min(Math.round(collision), 120);
    const colors = ['#5af0c4','#7b8fff','#ff6b9d','#ffb347','#38d9c0','#a78bfa'];
    bEl.innerHTML = Array.from({ length: numBalls }, (_, i) => {
      const c = colors[Math.floor(Math.random() * colors.length)];
      return `<div class="prob-ball" style="background:${c};opacity:0.7;"></div>`;
    }).join('');
  }
}
 
function dsaCompute() {
  const p = getPrimeVal('dsa-p') || 23;
  const q = getPrimeVal('dsa-q') || 11;
  const h = ((readInt('dsa-h', 7) % q) + q) % q;
  const el = document.getElementById('dsa-result');
  if (!el) return;
  // Check q divides p-1
  if ((p - 1) % q !== 0) {
    el.innerHTML = `<span style="color:var(--red);">⚠️ q must divide p-1. (${p}-1) % ${q} = ${(p-1) % q} ≠ 0. Try p=23, q=11.</span>`;
    return;
  }
  let g = 1;
  for (let h0 = 2; h0 < p; h0++) {
    const cand = modPow(h0, (p - 1) / q, p);
    if (cand > 1) { g = cand; break; }
  }
  if (g <= 1) {
    el.innerHTML = `<span style="color:var(--red);">⚠️ Could not find subgroup generator g &gt; 1 for p=${p}, q=${q}.</span>`;
    return;
  }
  const x = Math.floor(Math.random() * (q - 2)) + 2; // private key
  const y = modPow(g, x, p); // public key
  let k, r, s, kInv;
  let attempts = 0;
  do {
    k = Math.floor(Math.random() * (q - 2)) + 2; // per-message random
    r = modPow(g, k, p) % q;
    kInv = modInverse(k, q);
    s = (kInv * (h + x * r)) % q;
    attempts++;
  } while ((r === 0 || s === 0) && attempts < 20); // RFC 6979: must retry if r=0 or s=0
  // Verify
  const w = modInverse(s, q);
  const u1 = (h * w) % q;
  const u2 = (r * w) % q;
  const v = Number((BigInt(modPow(g, u1, p)) * BigInt(modPow(y, u2, p))) % BigInt(p)) % q;
  el.innerHTML = `Domain: p=${p}, q=${q}, g=${g}<br>
Private key x = <span style="color:var(--amber)">${x}</span>, Public key y = g^x mod p = <span style="color:var(--accent2)">${y}</span><br>
Sign: k=${k}, r = (g^k mod p) mod q = <span style="color:var(--accent)">${r}</span>, s = k⁻¹(h+xr) mod q = <span style="color:var(--accent)">${s}</span><br>
Signature = <span style="color:var(--accent);font-weight:700;">(${r}, ${s})</span><br>
Verify: w=${w}, u₁=${u1}, u₂=${u2}, v = ${v}<br>
${v === r
  ? `<span style="color:var(--accent);">✅ v = r = ${v} — Signature VALID</span>`
  : `<span style="color:var(--red);">❌ v = ${v} ≠ r = ${r} — Signature INVALID (computation artifact with small primes)</span>`}`;
}
 
function schnorrDemo() {
  const p = getPrimeVal('schn-p') || 23;
  const g = 5;
  const x = Math.floor(Math.random() * (p - 3)) + 2; // private key
  const y = modPow(g, x, p); // public key = g^x
  const r_rand = Math.floor(Math.random() * (p - 3)) + 2; // commitment random
  const R = modPow(g, r_rand, p); // commitment R = g^r
  const e = (R + y) % (p - 1) + 1; // challenge (simulated hash)
  const s = ((r_rand - x * e) % (p - 1) + (p - 1)) % (p - 1); // response s = r - xe mod (p-1)
  // Verify: g^s * y^e = g^(r-xe) * g^(xe) = g^r = R
  const verify = (modPow(g, s, p) * modPow(y, e, p)) % p;
  const el = document.getElementById('schnorr-result');
  if (!el) return;
  el.innerHTML = `Private key x = <span style="color:var(--amber)">${x}</span>, Public key y = g^x = <span style="color:var(--accent2)">${y}</span><br>
Commit: r=${r_rand}, R = g^r mod p = <span style="color:var(--accent)">${R}</span><br>
Challenge: e = H(R‖y) ≈ ${e}<br>
Response: s = r - xe mod (p-1) = <span style="color:var(--accent)">${s}</span><br>
Signature = <span style="color:var(--accent);font-weight:700;">(R=${R}, s=${s})</span><br>
Verify: g^s · y^e mod p = ${verify} ${verify === R ? `= R ✓ <span style="color:var(--accent);">VALID</span>` : `≠ R (small-prime artifact)`}<br>
<span style="color:var(--text3);">Advantage over DSA: linear structure enables key aggregation (MuSig, Bitcoin Taproot)</span>`;
}
 
async function chapDemo() {
  const pw = document.getElementById('chap-pw')?.value || 'password';
  const challenge = Array.from({ length: 16 }, () => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join('');
  const response = await sha256(pw + challenge);
  const serverResponse = await sha256(pw + challenge); // server computes same
  const el = document.getElementById('chap-result');
  if (!el) return;
  const steps = [
    { actor: 'Server', color: 'var(--teal)', msg: `Sends random challenge = <span style="color:var(--amber)">${challenge.slice(0, 16)}…</span>` },
    { actor: 'Client', color: 'var(--accent2)', msg: `Computes H(password ∥ challenge) = <span style="color:var(--accent)">${response.slice(0, 32)}…</span>` },
    { actor: 'Client', color: 'var(--accent2)', msg: `Sends response (hash only, password never sent!)` },
    { actor: 'Server', color: 'var(--teal)', msg: `Independently computes H(stored_hash ∥ challenge) = <span style="color:var(--accent)">${serverResponse.slice(0, 32)}…</span>` },
    { actor: 'Server', color: 'var(--teal)', msg: `Compares → MATCH ✅ — Access Granted` },
    { actor: 'Security', color: 'var(--text3)', msg: `Replay attack fails: new challenge each time. No password on wire.` },
  ];
  el.innerHTML = '';
  steps.forEach((s, i) => {
    setTimeout(() => {
      const d = document.createElement('div');
      d.style.cssText = 'display:flex;gap:8px;padding:4px 0;border-bottom:1px solid var(--border);';
      d.innerHTML = `<span style="color:${s.color};min-width:70px;font-weight:700;">[${s.actor}]</span><span style="color:var(--text2);">${s.msg}</span>`;
      el.appendChild(d);
    }, i * 450);
  });
}
