/* =========================================================
   UNIT 4: ADVANCED ASYMMETRIC ATTACKS
   ========================================================= */
function buildAsymAdv(){
  document.getElementById('asymadv-display').innerHTML=`
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
    <!-- Small Prime Factorization -->
    <div class="atk-panel">
      <div class="atk-hdr"><div class="atk-badge">RSA ATTACK</div><div style="font-size:13px;font-weight:700;">Small Prime Factorization</div></div>
      <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:10px;">If p or q are small, n is easy to factor by trial division. Use p,q ≥ 512 bits in practice.</div>
      <div class="ctrl-row"><div class="ctrl-grp"><span class="ctrl-lbl">n (small)</span><input class="ctrl-in" id="sfa-n" value="77" style="width:80px;"></div><button class="btn btn-danger" onclick="smallPrimeFactor()">⚡ Factor n</button></div>
      <div id="sfa-res" style="font-family:var(--mono);font-size:12px;line-height:2;margin-top:8px;"></div>
    </div>
    <!-- Low Exponent Attack -->
    <div class="atk-panel">
      <div class="atk-hdr"><div class="atk-badge">RSA ATTACK</div><div style="font-size:13px;font-weight:700;">Low Encryption Exponent (e=3)</div></div>
      <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:10px;">When e=3 and M is small, M³ < n — so C = M³ mod n = M³ and ∛C = M directly!</div>
      <div class="ctrl-row"><div class="ctrl-grp"><span class="ctrl-lbl">Message M</span><input class="ctrl-in" id="low-e-m" value="5" style="width:80px;"></div><button class="btn btn-danger" onclick="lowEAttack()">⚡ Attack</button></div>
      <div id="low-e-res" style="font-family:var(--mono);font-size:12px;line-height:2;margin-top:8px;"></div>
    </div>
    <!-- Common Modulus Attack -->
    <div class="atk-panel">
      <div class="atk-hdr"><div class="atk-badge">RSA ATTACK</div><div style="font-size:13px;font-weight:700;">Common Modulus Attack</div></div>
      <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:10px;">If same message M encrypted with two different exponents e₁, e₂ sharing modulus n, recover M using EEA when gcd(e₁,e₂)=1.</div>
      <button class="btn btn-danger" onclick="commonModAttack()">⚡ Simulate Attack</button>
      <div id="cma-res" style="font-family:var(--mono);font-size:12px;line-height:2;margin-top:8px;"></div>
    </div>
    <!-- ECC ECDLP -->
    <div class="atk-panel">
      <div class="atk-hdr"><div class="atk-badge">ECC HARDNESS</div><div style="font-size:13px;font-weight:700;">ECDLP — Elliptic Curve Discrete Log</div></div>
      <div class="theory-box"><h4>📖 Theory — ECDLP Visualizer</h4><p><span class="t-tag asym">Asymmetric</span><span class="t-tag secure">Hard Problem</span> Given points P and Q=kP on an elliptic curve, find k. No sub-exponential algorithm is known for general curves — unlike classical DLP.</p><p class="t-formula">Best classical attack: Pollard's rho — O(√n) · 256-bit curve → 2¹²⁸ security · kP via O(log k) double-and-add steps</p><p>Each step is either a <strong>point doubling</strong> (tangent line, same point) or <strong>point addition</strong> (secant line, two distinct points). Fast to compute in O(log k) steps — computationally infeasible to reverse. This asymmetry is the foundation of all ECC security.</p></div>
      <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:10px;">Given Q = kP on a curve, find k. No sub-exponential algorithm known for properly chosen curves.</div>
      <div class="ctrl-row">${makePrimeInput('ecdlp-p',17,'Prime p',70,'ecdlpDemo()')}</div>
      <button class="btn btn-primary" onclick="ecdlpDemo()" style="margin-top:8px;">▶ Compute Q = kP</button>
      <div id="ecdlp-res" style="font-family:var(--mono);font-size:12px;line-height:1.8;margin-top:8px;"></div>
    </div>
  </div>
  <div class="info-box" style="margin-top:14px;"><h3>📚 RSA Security Summary</h3><p>RSA security relies on the Integer Factorization Problem (IFP). Practical attacks exploit implementation weaknesses: (1) Wiener's attack if d &lt; n^0.25, (2) Franklin-Reiter if related plaintexts with same e, (3) Coppersmith if message has small padding. OAEP padding prevents most padding oracle attacks. Use 2048+ bit keys, e=65537, random padding (PKCS#1 v2.1 OAEP).</p></div>`;
}

function smallPrimeFactor(){const n=parseInt(document.getElementById('sfa-n')?.value||77);const el=document.getElementById('sfa-res');if(!el)return;let found=false;for(let i=2;i<=Math.sqrt(n);i++){if(n%i===0){el.innerHTML=`<span style="color:var(--red);">n = ${n} = ${i} × ${n/i}</span><br>Private key d immediately derivable!<br>φ(n) = ${i-1} × ${n/i-1} = ${(i-1)*(n/i-1)}`;found=true;break;}}if(!found)el.innerHTML=`<span style="color:var(--accent);">n = ${n} appears to be prime (not an RSA modulus) or not easily factorable by trial division.</span>`;}

function lowEAttack() {
  const m = readInt('low-e-m', 5);
  const e = 3;
  const p = 61, q = 53, n = p * q;
  const cipher = modPow(m, e, n);
  const cubeRoot = Math.round(Math.cbrt(m * m * m));
  const el = document.getElementById('low-e-res');
  if (!el) return;
  if (m * m * m < n) {
    el.innerHTML = `M = ${m}, e = 3, n = ${n}<br>
C = M³ = ${m}³ = <span style="color:var(--amber)">${m * m * m}</span><br>
<span style="color:var(--red);">M³ = ${m * m * m} &lt; n = ${n} — no modular reduction!</span><br>
<span style="color:var(--red);">Attack: ∛${m * m * m} = <strong>${cubeRoot}</strong> = M ✓ Key NOT needed!</span><br>
<span style="color:var(--accent);">Fix: Always use OAEP padding. Never encrypt small messages with small e.</span>`;
  } else {
    el.innerHTML = `M = ${m}, e = 3, n = ${n}<br>
C = M³ mod n = ${cipher}<br>
<span style="color:var(--accent);">M³ = ${m * m * m} ≥ n — modular reduction occurred; direct cube root fails here.<br>
(Use broadcast attack across 3 recipients for general e=3 exploit.)</span>`;
  }
}
 
function commonModAttack() {
  const p = 61, q = 53, n = p * q;
  const phi = (p - 1) * (q - 1);
  const e1 = 17, e2 = 11;
  const m = 42;
  const c1 = modPow(m, e1, n);
  const c2 = modPow(m, e2, n);
  // EEA to find a, b such that a*e1 + b*e2 = 1
  // For demo, we find these via EEA
  let [or, r] = [e1, e2], [os, s] = [1, 0];
  while (r !== 0) {
    const q2 = Math.floor(or / r);
    [or, r] = [r, or - q2 * r];
    [os, s] = [s, os - q2 * s];
  }
  const a = os, b = Math.round((1 - a * e1) / e2);
  const el = document.getElementById('cma-res');
  if (!el) return;
  el.innerHTML = `n = ${n} (shared), M = ${m}<br>
e₁ = ${e1} → C₁ = M^e₁ mod n = <span style="color:var(--accent2)">${c1}</span><br>
e₂ = ${e2} → C₂ = M^e₂ mod n = <span style="color:var(--accent2)">${c2}</span><br>
<br>EEA: ${a}×${e1} + ${b}×${e2} = gcd(${e1},${e2}) = ${or}<br>
${or === 1
  ? `<span style="color:var(--red);">M = C₁^${a} × C₂^${b} mod n — recovered M without private key!</span><br>
<span style="color:var(--text3);">Fix: Never reuse modulus n across multiple key pairs.</span>`
  : `<span style="color:var(--accent);">gcd(e₁,e₂) = ${or} ≠ 1 — attack fails here (choose coprime exponents for demo).</span>`
}`;
}
 
function ecdlpDemo() {
  const p = getPrimeVal('ecdlp-p') || 17;
  const a = -1, b = 1;
  // Find curve points
  const pts = [];
  for (let x = 0; x < p; x++) {
    const rhs = (((x * x * x + a * x + b) % p) + p) % p;
    for (let y = 0; y < p; y++) {
      if ((y * y) % p === rhs) pts.push([x, y]);
    }
  }
  const el = document.getElementById('ecdlp-res');
  if (!el) return;
  if (pts.length < 2) {
    el.innerHTML = `<span style="color:var(--red);">Not enough points on curve over F_${p}. Try p=17 or p=23.</span>`;
    return;
  }
  const P = pts[0];
  const k = Math.floor(Math.random() * 6) + 2;
  // Proper k*P via repeated point addition using a separate accumulator
  // ecAdd(x1,y1, x2,y2): adds two distinct points or doubles when equal
  function ecAdd(x1,y1,x2,y2){
    let lam;
    if(x1===x2&&y1===y2){
      // Point doubling
      if(y1===0) return null; // point of order 2, result is point at infinity
      lam=((3*x1*x1+a)%p*modInverse((2*y1+p)%p,p))%p;
    } else {
      if(x1===x2) return null; // x equal, y opposite => point at infinity
      // Point addition
      lam=(((y2-y1+p)%p)*modInverse((x2-x1+p)%p,p))%p;
    }
    const nx=((lam*lam-x1-x2)%p+p)%p;
    const ny=((lam*(x1-nx)-y1)%p+p)%p;
    return [nx,ny];
  }
  let [Qx,Qy]=[P[0],P[1]];
  for(let i=1;i<k;i++){const res=ecAdd(Qx,Qy,P[0],P[1]);if(!res)break;[Qx,Qy]=res;}
  el.innerHTML = `Curve: y² = x³ ${a}x + ${b} over F_${p}<br>
Generator P = (${P[0]}, ${P[1]})<br>
Private key k = <span style="color:var(--amber)">${k}</span> (secret)<br>
Public key Q = k·P = <span style="color:var(--accent)">(${Qx}, ${Qy})</span><br>
<br>Given P and Q, finding k requires checking all multiples of P.<br>
<span style="color:var(--text2);">For real curves (256-bit), this takes ~2¹²⁸ operations — computationally infeasible.</span><br>
<span style="color:var(--text3);">${pts.length} points on curve | ECDLP hardness holds for large p</span>`;
}
