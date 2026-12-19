/* =========================================================
   UNIT 6: CRYPTOGRAPHIC FRONTIERS
   ========================================================= */
 
function buildFrontiers() {
  document.getElementById('frontiers-display').innerHTML = `
  <!-- Homomorphic Encryption -->
  <div class="viz-box" style="border-color:rgba(167,139,250,0.3);">
    <div class="viz-title" style="color:var(--violet);">🔮 Homomorphic Encryption (HE)</div>
    <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:12px;">
      Compute on encrypted data without decrypting. Server sees only ciphertexts but performs operations whose results, when decrypted, equal operating on plaintexts directly.
    </div>
    <div class="theory-box"><h4>📖 Theory — Homomorphic Encryption</h4><p><span class="t-tag secure">Advanced</span> HE allows computation on encrypted data — the server never sees plaintexts. Decrypting the result equals computing on the originals. Enables privacy-preserving cloud computing.</p><p class="t-formula">Additive: Dec(Enc(a)+Enc(b)) = a+b · Scalar: Dec(Enc(a)·b) = a·b · FHE: arbitrary circuits (Gentry 2009)</p><p>FHE is 10⁴–10⁶× slower than plaintext today but accelerating fast via CKKS (approximate arithmetic for ML) and TFHE (boolean gates per cycle).</p></div>
    <div class="ctrl-row">
      
<div class="ctrl-grp"><span class="ctrl-lbl">Value A</span><input class="ctrl-in" id="he-a" value="7" style="width:65px;" oninput="heDemo()"></div>
      <div class="ctrl-grp"><span class="ctrl-lbl">Value B</span><input class="ctrl-in" id="he-b" value="5" style="width:65px;" oninput="heDemo()"></div>
      <button class="btn btn-violet" onclick="heDemo()">🔮 Compute Encrypted</button>
    </div>
    <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:16px;align-items:start;margin-top:12px;">
      <div style="background:rgba(90,240,196,0.06);border:1px solid rgba(90,240,196,0.2);border-radius:8px;padding:12px;">
        <div style="color:var(--accent);font-weight:700;margin-bottom:8px;">👤 Client (has key)</div>
        <div id="he-client" style="font-family:var(--mono);font-size:11px;line-height:2;"></div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:6px;padding-top:28px;">
        <div style="color:var(--text3);font-size:20px;">⟷</div>
        <div style="font-size:10px;color:var(--text3);font-family:var(--mono);text-align:center;">Ciphertexts only</div>
      </div>
      <div class="he-server">
        <div style="color:var(--violet);font-weight:700;margin-bottom:8px;">☁️ Server (no key)</div>
        <div id="he-server-display" style="font-family:var(--mono);font-size:11px;line-height:2;"></div>
      </div>
    </div>
    <div id="he-result" style="font-family:var(--mono);font-size:12px;margin-top:12px;padding:10px;background:var(--bg3);border-radius:7px;"></div>
    <div style="margin-top:10px;font-family:var(--mono);font-size:11px;color:var(--text3);">
      Real HE schemes: Paillier (additive), BGV/BFV (leveled), CKKS (approximate arithmetic), TFHE (fast gate operations). Used in private ML inference, medical analytics, financial computation.
    </div>
  </div>
 
  <!-- Secure Multi-Party Computation -->
  <div class="viz-box" style="border-color:rgba(90,240,196,0.3);">
    <div class="viz-title" style="color:var(--accent);">🤝 Secure Multi-Party Computation (MPC)</div>
    <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:12px;">
      Multiple parties jointly compute a function over their private inputs without revealing those inputs to each other.
      Example: 3 employees learn whose salary is highest without revealing their salaries.
    </div>
    <div class="theory-box"><h4>📖 Theory — Multi-Party Computation</h4><p><span class="t-tag secure">Advanced</span> MPC lets n parties compute f(x₁,…,xₙ) without revealing individual inputs. Additive secret sharing underpins it: split a value into random shares that sum to the secret mod p.</p><p class="t-formula">s = s₁+s₂+s₃ mod p · Each sᵢ uniformly random · Any k−1 shares → zero information about s</p><p>Applications: private salary comparison (demo below), privacy-preserving ML, private set intersection for contact tracing, and multi-sig cryptocurrency wallets.</p></div>
    <div class="ctrl-row">
      
<div class="ctrl-grp"><span class="ctrl-lbl">Alice's salary</span><input class="ctrl-in" id="mpc-a" value="85000" style="width:90px;" oninput="mpcDemo()"></div>
      <div class="ctrl-grp"><span class="ctrl-lbl">Bob's salary</span><input class="ctrl-in" id="mpc-b" value="92000" style="width:90px;" oninput="mpcDemo()"></div>
      <div class="ctrl-grp"><span class="ctrl-lbl">Carol's salary</span><input class="ctrl-in" id="mpc-c" value="78000" style="width:90px;" oninput="mpcDemo()"></div>
      <button class="btn btn-primary" onclick="mpcDemo()">▶ Compute Max Securely</button>
    </div>
    <div id="mpc-result" style="font-family:var(--mono);font-size:12px;line-height:2;margin-top:8px;"></div>
    <div style="margin-top:10px;">
      <div style="font-size:11px;font-weight:700;color:var(--text);margin-bottom:8px;">MPC Protocols</div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;font-family:var(--mono);font-size:11px;">
        ${[
          { name: 'Secret Sharing', desc: 'Shamir\'s: Split secret into n shares, need k to reconstruct.' },
          { name: 'Garbled Circuits', desc: 'Yao\'s: Boolean circuit garbled so only one party evaluates it.' },
          { name: 'GMW Protocol', desc: 'XOR-based secret sharing for boolean circuits.' },
        ].map(m => `<div style="background:var(--bg3);border:1px solid var(--border);border-radius:6px;padding:8px;">
          <div style="color:var(--accent);font-weight:700;margin-bottom:4px;">${m.name}</div>
          <div style="color:var(--text3);">${m.desc}</div>
        </div>`).join('')}
      </div>
    </div>
  </div>
 
  <!-- Zero-Knowledge Proofs -->
  <div class="viz-box" style="border-color:rgba(255,107,157,0.3);">
    <div class="viz-title" style="color:var(--accent3);">🕳️ Zero-Knowledge Proofs (ZKP)</div>
    <div class="theory-box"><h4>📖 Theory — Zero-Knowledge Proofs</h4><p><span class="t-tag secure">Advanced</span> A ZKP lets a prover (Peggy) convince a verifier (Victor) she knows a secret without revealing anything about it. Requires: Completeness, Soundness, and Zero-Knowledge.</p><p class="t-formula">Cave: P(cheat and pass n rounds) = (1/2)ⁿ · After 20 rounds: probability ≈ 0.000095%</p><p>ZKPs power Zcash (zk-SNARKs for private transactions), Ethereum rollups (validity proofs), and anonymous credentials. Modern zk-STARKs need no trusted setup and are quantum-resistant.</p></div>
    <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:12px;">
      Prove you know a secret without revealing it. Three properties: Completeness (honest prover always convinces), Soundness (cheater can't convince), Zero-Knowledge (verifier learns nothing).
    </div>
    <!-- Ali Baba Cave Simulation -->
    <div style="font-size:11px;font-weight:700;color:var(--text);margin-bottom:8px;">Classic "Ali Baba Cave" Interactive Protocol</div>
    <div style="font-size:11px;color:var(--text3);font-family:var(--mono);margin-bottom:10px;">Peggy knows the magic word to pass door D. Victor challenges: emerge from left (A) or right (B). If Peggy always complies, she knows the secret (probability of cheating = 1/2^rounds).</div>
    <button class="btn btn-primary" onclick="zkpCave(true)" style="margin-right:6px;">▶ Honest Prover (8 rounds)</button><button class="btn btn-danger" onclick="zkpCave(false)">💀 Cheater Mode</button>
    <div id="zkp-cave" style="margin-top:10px;font-family:var(--mono);font-size:11px;"></div>
    <!-- ZKP Types -->
    <div style="margin-top:14px;">
      <div style="font-size:11px;font-weight:700;color:var(--text);margin-bottom:8px;">Modern ZKP Systems</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:var(--mono);font-size:11px;">
        ${[
          { name: 'zk-SNARKs', full: 'Succinct Non-Interactive ARguments of Knowledge', usage: 'Zcash, Ethereum, compact proofs', color: 'var(--accent3)' },
          { name: 'zk-STARKs', full: 'Scalable Transparent ARguments of Knowledge', usage: 'StarkNet, no trusted setup, quantum-resistant', color: 'var(--violet)' },
          { name: 'Bulletproofs', full: 'Short non-interactive zero-knowledge proofs', usage: 'Monero, range proofs, no trusted setup', color: 'var(--teal)' },
          { name: 'PLONK', full: 'Permutations over Lagrange-bases for Non-interactive', usage: 'Universal & updatable trusted setup', color: 'var(--amber)' },
        ].map(z => `<div style="background:var(--bg3);border:1px solid var(--border);border-left:3px solid ${z.color};border-radius:6px;padding:8px;">
          <div style="color:${z.color};font-weight:700;">${z.name}</div>
          <div style="color:var(--text2);font-size:10px;margin-top:2px;">${z.full}</div>
          <div style="color:var(--text3);font-size:10px;margin-top:3px;">📍 ${z.usage}</div>
        </div>`).join('')}
      </div>
    </div>
  </div>
 
  
  <!-- Shamir Secret Sharing -->
  <div class="viz-box" style="border-color:rgba(90,240,196,0.3);">
    <div class="viz-title" style="color:var(--accent);">🔪 Shamir\'s Secret Sharing</div>
    <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:12px;">
      Split a secret S into n shares so any k shares recover S, but k−1 shares reveal nothing.
      Based on polynomial interpolation over a finite field (prime p=257).
    </div>
    <div class="theory-box"><h4>📖 Theory — Shamir Secret Sharing</h4><p><span class="t-tag secure">Advanced</span> Adi Shamir (1979). Splits secret S into n shares so any k shares recover S, but k−1 shares reveal absolutely nothing — information-theoretically secure over a finite field.</p><p class="t-formula">f(x) = S + a₁x + … + aₖ₋₁xᵏ⁻¹ (mod p) · Shares: {(i, f(i))} for i=1…n · Recovery: Lagrange interpolation</p><p>Security: k−1 points on a degree-(k−1) polynomial leave S as a free parameter — provably zero information leaked. Used in HSMs, cryptocurrency wallet backup (2-of-3 keys), and password manager master key protection.</p></div>
    <div class="ctrl-row">
      <div class="ctrl-grp"><span class="ctrl-lbl">Secret S (0–256)</span><input class="ctrl-in" id="ss-secret" value="42" style="width:70px;"></div>
      <div class="ctrl-grp"><span class="ctrl-lbl">Shares n</span><input class="ctrl-in" id="ss-n" value="5" style="width:50px;"></div>
      <div class="ctrl-grp"><span class="ctrl-lbl">Threshold k</span><input class="ctrl-in" id="ss-k" value="3" style="width:50px;"></div>
      <button class="btn btn-primary" onclick="shamirSecretShare()">🔪 Split Secret</button>
    </div>
    <div id="ss-result" style="font-family:var(--mono);font-size:11px;line-height:2;margin-top:10px;"></div>
  </div>
  <!-- Code Obfuscation -->
  <div class="viz-box" style="border-color:rgba(255,179,71,0.3);">
    <div class="viz-title" style="color:var(--amber);">🌀 Code Obfuscation & Indistinguishability</div>
    <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:12px;">
      Indistinguishability Obfuscation (iO): Transform a program P into O(P) such that O(P) and O(Q) are computationally indistinguishable for any equivalent programs P, Q.
      iO is a powerful primitive — if it exists, it implies almost all other crypto.
    </div>
    <div class="ctrl-row">
      <button class="btn btn-primary" onclick="obfuscateDemo()">🌀 Obfuscate Code</button>
      <button class="btn btn-sec" onclick="resetObfuscate()">↺ Reset</button>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px;">
      <div>
        <div style="font-size:10px;color:var(--text3);font-family:var(--mono);margin-bottom:6px;">ORIGINAL CODE</div>
        <div class="code-box" id="obf-original">function checkPass(pw) {
  const secret = "hunter2";
  return pw === secret;
}</div>
      </div>
      <div>
        <div style="font-size:10px;color:var(--text3);font-family:var(--mono);margin-bottom:6px;">OBFUSCATED CODE</div>
        <div class="code-box" id="obf-result" style="color:var(--amber);"></div>
      </div>
    </div>
    <div style="margin-top:12px;font-family:var(--mono);font-size:11px;color:var(--text3);">
      Practical obfuscation: variable renaming, control-flow flattening, dead-code insertion, string encryption, MBA (Mixed Boolean-Arithmetic) expressions.
      True iO remains a theoretical construct (Garg et al. 2013 candidate based on multilinear maps, but no practically secure iO exists yet).
    </div>
    <div style="margin-top:10px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;font-family:var(--mono);font-size:11px;">
      ${[
        { name: 'Point Obfuscation', desc: 'Hide a single secret point. Provably secure under 1-way functions.' },
        { name: 'VBB Obfuscation', desc: 'Virtual Black Box: impossible in general (Barak et al. 2001 impossibility).' },
        { name: 'iO (best known)', desc: 'Indistinguishability: weaker than VBB but still implies most primitives.' },
      ].map(o => `<div style="background:var(--bg3);border:1px solid var(--border);border-radius:6px;padding:8px;">
        <div style="color:var(--amber);font-weight:700;">${o.name}</div>
        <div style="color:var(--text3);margin-top:3px;">${o.desc}</div>
      </div>`).join('')}
    </div>
  </div>`;
 
  heDemo();
  mpcDemo();
}
 
function heDemo() {
  const a = readInt('he-a', 7);
  const b = readInt('he-b', 5);
  // Real modular-noise linear HE: Enc(x) = (x + r * M) mod (M * K)
  // Since N = M * K is a multiple of M, (encA + encB) mod N ≡ a + b (mod M)
  // and (encA * b) mod N ≡ a * b (mod M), so Dec(c) = c mod M actually recovers the result!
  const M = 100000007;
  const K = 97;
  const N = M * K;
  const r1 = Math.floor(Math.random() * 50) + 1;
  const r2 = Math.floor(Math.random() * 50) + 1;
  const encA = (((a + r1 * M) % N) + N) % N;
  const encB = (((b + r2 * M) % N) + N) % N;
  const encSum = (encA + encB) % N;
  const encProd = (encA * ((b % M + M) % M)) % N;
  const decSum = encSum % M;
  const decProd = encProd % M;
 
  const clientEl = document.getElementById('he-client');
  if (clientEl) {
    clientEl.innerHTML = `a = <span style="color:var(--accent)">${a}</span><br>
b = <span style="color:var(--accent)">${b}</span><br>
Enc(a) = <span style="color:var(--text3)">${encA}</span><br>
Enc(b) = <span style="color:var(--text3)">${encB}</span><br>
<span style="color:var(--accent);">Sends ciphertexts →</span>`;
  }
  const serverEl = document.getElementById('he-server-display');
  if (serverEl) {
    serverEl.innerHTML = `Receives Enc(a)=${encA}, Enc(b)=${encB}<br>
Computes Enc(a)+Enc(b) = <span style="color:var(--violet)">${encSum}</span><br>
Computes Enc(a)×b = <span style="color:var(--violet)">${encProd}</span><br>
<span style="color:var(--text3);">(has no idea a=${a}, b=${b})</span>`;
  }
  const resEl = document.getElementById('he-result');
  if (resEl) {
    resEl.innerHTML = `Client decrypts:<br>
Dec(Enc(a)+Enc(b)) = <span style="color:var(--accent);font-weight:700;">${decSum}</span> ✓ = ${a}+${b}<br>
Dec(Enc(a)×b) = <span style="color:var(--accent);font-weight:700;">${decProd}</span> ✓ = ${a}×${b}<br>
<span style="color:var(--text3);">The server performed arithmetic on the client's private data without ever knowing it.</span>`;
  }
}
 
function mpcDemo() {
  const a = readInt('mpc-a', 85000);
  const b = readInt('mpc-b', 92000);
  const c = readInt('mpc-c', 78000);
  const max = Math.max(a, b, c);
  const winner = max === a ? 'Alice' : max === b ? 'Bob' : 'Carol';
  const el = document.getElementById('mpc-result');
  if (!el) return;
  // Additive secret sharing: split val into 3 shares s1+s2+s3 = val (mod p)
  // Each individual share is uniformly random and reveals nothing about val
  const p = 100003; // large prime
  const share = (val) => {
    const s1 = Math.floor(Math.random() * p);
    const s2 = Math.floor(Math.random() * p);
    const s3 = ((val - s1 - s2) % p + p) % p; // s1+s2+s3 = val mod p
    return [s1, s2, s3];
  };
  const [sa1, sa2, sa3] = share(a);
  const [sb1, sb2, sb3] = share(b);
  const [sc1, sc2, sc3] = share(c);
  el.innerHTML = `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:12px;">
    <div style="background:rgba(123,143,255,0.08);border:1px solid var(--accent2);border-radius:6px;padding:8px;">
      <div style="color:var(--accent2);font-weight:700;">Alice</div>
      <div style="color:var(--text3);">Private: ${a.toLocaleString()}</div>
      <div style="font-size:10px;color:var(--text3);">Shares sent: ${sa2}, ${sa3}</div>
      <div style="font-size:10px;color:var(--text3);">Keeps: ${sa1}</div>
    </div>
    <div style="background:rgba(56,217,192,0.08);border:1px solid var(--teal);border-radius:6px;padding:8px;">
      <div style="color:var(--teal);font-weight:700;">Bob</div>
      <div style="color:var(--text3);">Private: ${b.toLocaleString()}</div>
      <div style="font-size:10px;color:var(--text3);">Shares sent: ${sb1}, ${sb3}</div>
      <div style="font-size:10px;color:var(--text3);">Keeps: ${sb2}</div>
    </div>
    <div style="background:rgba(255,107,157,0.08);border:1px solid var(--accent3);border-radius:6px;padding:8px;">
      <div style="color:var(--accent3);font-weight:700;">Carol</div>
      <div style="color:var(--text3);">Private: ${c.toLocaleString()}</div>
      <div style="font-size:10px;color:var(--text3);">Shares sent: ${sc1}, ${sc2}</div>
      <div style="font-size:10px;color:var(--text3);">Keeps: ${sc3}</div>
    </div>
  </div>
  <div style="background:rgba(90,240,196,0.06);border:1px solid rgba(90,240,196,0.25);border-radius:7px;padding:10px;">
    Protocol result: Highest salary belongs to <span style="color:var(--accent);font-weight:700;">${winner}</span> (${max.toLocaleString()})<br>
    <span style="color:var(--text3);font-size:11px;">No participant learned the others' exact salaries — only the maximum and who holds it.</span>
  </div>`;
}
 
let zkpRound = 0, zkpSuccess = 0;
function zkpCave(knowsSecret) {
  // knowsSecret=true: honest prover; knowsSecret=false: cheater (guessing)
  if (knowsSecret === undefined) knowsSecret = true;
  const el = document.getElementById('zkp-cave');
  if (!el) return;
  el.innerHTML = '';
  zkpRound = 0; zkpSuccess = 0;
  const total = 8;
  const runRound = () => {
    if (zkpRound >= total) {
      const prob = Math.pow(0.5, total) * 100;
      const d = document.createElement('div');
      d.style.cssText = 'padding:8px;background:rgba(90,240,196,0.08);border:1px solid rgba(90,240,196,0.25);border-radius:6px;margin-top:8px;font-weight:700;';
      if (knowsSecret) {
        d.innerHTML = `<span style="color:var(--accent);">All ${total} rounds passed! ✅</span><br>
<span style="color:var(--text2);font-size:11px;">Probability Peggy cheated: (1/2)^${total} = ${prob.toFixed(4)}% — negligible. Verifier convinced.</span>`;
      } else {
        const caught = total - zkpSuccess;
        d.innerHTML = `<span style="color:${caught>0?'var(--red)':'var(--amber)'};">Cheater ${caught>0?'CAUGHT after '+caught+' fail(s) ❌':'got lucky this run ⚠️'}</span><br>
<span style="color:var(--text2);font-size:11px;">Without the secret, each round succeeds only 50% by luck. After ${total} rounds: ${prob.toFixed(2)}% chance of fooling Victor.</span>`;
      }
      el.appendChild(d);
      return;
    }
    zkpRound++;
    const peggyPath = Math.random() > 0.5 ? 'A' : 'B';
    const victorCall = Math.random() > 0.5 ? 'A' : 'B';
    // Honest prover always exits the correct side; cheater just guesses
    const success = knowsSecret ? true : (peggyPath === victorCall);
    if (success) zkpSuccess++;
    const d = document.createElement('div');
    d.style.cssText = 'display:flex;gap:10px;padding:5px 0;border-bottom:1px solid var(--border);';
    d.innerHTML = `<span style="color:var(--text3);min-width:60px;">Round ${zkpRound}</span>
<span style="color:var(--accent2);">Peggy enters: ${peggyPath}</span>
<span style="color:var(--amber);">Victor calls: ${victorCall}</span>
<span style="color:${success?'var(--accent)':'var(--red)'};">${success ? '✓ Emerged correctly' : '✗ Caught!'}</span>`;
    el.appendChild(d);
    setTimeout(runRound, simDelay(400));
  };
  runRound();
}
 
function obfuscateDemo() {
  const el = document.getElementById('obf-result');
  if (!el) return;
  const obf = `const _0x3f2a=['aGh1bnRlcjI=','Y2hhckNvZGVBdA=='];
(function(_0x1a2b,_0x3c4d){const _0x5e6f=
  function(_0x7a8b){while(--_0x7a8b){
  _0x1a2b['push'](_0x1a2b['shift']());}};
  _0x5e6f(++_0x3c4d);}(_0x3f2a,0x1d3));
function _0xb4f1(_0x2e3f,_0x4a5b){
  const _0x3f2a=_0x3f2a();
  return _0xb4f1=function(_0xc6d7,_0xe8f9){
    _0xc6d7=_0xc6d7-0x1f4;
    let _0x1a2b=_0x3f2a[_0xc6d7];
    return _0x1a2b;},_0xb4f1(_0x2e3f,_0x4a5b);}
function checkPass(_0x9a1b){
  const _0x7c8d=atob(_0xb4f1(0x1f4));
  return (_0x9a1b['\x6c\x65\x6e\x67\x74\x68']===
    _0x7c8d['\x6c\x65\x6e\x67\x74\x68'])&&
    _0x9a1b.split('').every(
      (_0x2e3f,_0x4a5b)=>
      (_0x2e3f[_0xb4f1(0x1f5)](0x0)^0x42)===
      (_0x7c8d[_0xb4f1(0x1f5)](_0x4a5b)^0x42));}`;
  el.textContent = obf;
}
 
function resetObfuscate() {
  const el = document.getElementById('obf-result');
  if (el) el.textContent = '';
}
