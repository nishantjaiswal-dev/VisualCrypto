/* =========================================================
   SHAMIR SECRET SHARING (Math Tools addition)
   ========================================================= */
 
function shamirSecretShare() {
  const secret = readInt('ss-secret', 42);
  const n = readInt('ss-n', 5);
  const k = readInt('ss-k', 3);
  const p = 257; // prime larger than max secret (256) and max n
  const el = document.getElementById('ss-result');
  if (!el) return;
  if (k < 1) { el.innerHTML = `<span style="color:var(--red);">k must be &ge; 1</span>`; return; }
  if (k > n) { el.innerHTML = `<span style="color:var(--red);">k must be &le; n</span>`; return; }
  if (secret < 0 || secret >= p) { el.innerHTML = `<span style="color:var(--red);">Secret must be in range 0–${p-1} (must be less than prime p=${p})</span>`; return; }
  if (n >= p) { el.innerHTML = `<span style="color:var(--red);">n must be less than prime p=${p}</span>`; return; }
  // Generate random polynomial of degree k-1
  const coeffs = [secret];
  for (let i = 1; i < k; i++) coeffs.push(Math.floor(Math.random() * (p - 1)) + 1);
  // Evaluate at points 1..n
  const shares = [];
  for (let x = 1; x <= n; x++) {
    let y = 0;
    for (let i = 0; i < k; i++) y = (y + coeffs[i] * modPow(x, i, p)) % p;
    shares.push([x, y]);
  }
  // Lagrange interpolation with first k shares
  const kShares = shares.slice(0, k);
  let recovered = 0n;
  const pn = BigInt(p);
  for (let i = 0; i < k; i++) {
    let num = BigInt(kShares[i][1]), den = 1n;
    for (let j = 0; j < k; j++) {
      if (i !== j) {
        num = (num * BigInt((-kShares[j][0] + p + p) % p)) % pn;
        den = (den * BigInt((kShares[i][0] - kShares[j][0] + p) % p)) % pn;
      }
    }
    const denInv = BigInt(modInverse(Number(den), p));
    recovered = (recovered + num * denInv) % pn;
  }
  recovered = Number(recovered);
  el.innerHTML = `Secret S = <span style="color:var(--accent)">${secret}</span> | Polynomial degree = ${k-1} | Prime p = ${p}<br>
Polynomial: f(x) = ${coeffs.map((c,i)=>i===0?c:`${c}x^${i}`).join(' + ')} (mod ${p})<br>
<br><span style="color:var(--amber);font-weight:700;">Shares (any ${k} of ${n} needed):</span><br>
${shares.map(([x,y])=>`  Share #${x}: <span style="color:var(--teal)">(${x}, ${y})</span>`).join('<br>')}<br>
<br>Reconstruction using shares #1–#${k} (Lagrange):<br>
Recovered S = <span style="color:${recovered===secret%p?'var(--accent)':'var(--red)'};font-weight:700;">${recovered}</span> ${recovered===secret%p?'✓':'✗'}`;
}
