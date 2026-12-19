/* =========================================================
   UNIT 2: KEY MANAGEMENT LIFECYCLE
   ========================================================= */
function buildKeyMgmt(){
  document.getElementById('keymgmt-display').innerHTML=`
  <!-- Lifecycle State Machine -->
  <div class="viz-box">
    <div class="viz-title">🔑 Key Lifecycle State Machine</div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-bottom:16px;" id="lifecycle-nodes">
      ${[
        {id:'gen',label:'Generation',icon:'⚙️',color:'var(--accent)',desc:'Secure random key generation using CSPRNG. Key length selection. Entropy sources (hardware RNG, OS entropy pool).'},
        {id:'store',label:'Storage/Use',icon:'🗃️',color:'var(--accent2)',desc:'HSM (Hardware Security Module) storage. Key wrapping with KEK. In-memory only during use. Key usage counters tracked.'},
        {id:'backup',label:'Backup',icon:'💾',color:'var(--teal)',desc:'Encrypted backup copies. M-of-N key splitting via Shamir Secret Sharing. Offline secure storage. Geographic distribution.'},
        {id:'update',label:'Rekeying',icon:'🔄',color:'var(--amber)',desc:'Automatic key rotation on schedule (e.g., 90 days). Triggered by compromise suspicion. Old key retained for decryption of old data.'},
        {id:'revoke',label:'Revocation',icon:'🚫',color:'var(--accent3)',desc:'Immediate invalidation on compromise. CRL update, OCSP notification. All certificates using key are revoked. Incident response triggered.'},
        {id:'destroy',label:'Destruction',icon:'💀',color:'var(--red)',desc:'Secure key deletion (zeroization). DoD 5220.22-M standard overwriting. Physical destruction of hardware. Destruction logs maintained.'},
      ].map(s=>`
        <div class="lifecycle-node" onclick="lifecycleSelect('${s.id}','${s.color}',document.getElementById('lc-desc'))">
          <div class="lifecycle-circle" style="background:${s.color}11;border-color:${s.color};" id="lc-${s.id}">
            <div style="font-size:20px;">${s.icon}</div>
          </div>
          <div class="lifecycle-label" style="color:${s.color};">${s.label}</div>
        </div>`).join('')}
    </div>
    <div style="display:flex;align-items:center;justify-content:center;gap:4px;font-size:18px;color:var(--text3);margin-bottom:12px;">→ → → → →</div>
    <div id="lc-desc" style="font-family:var(--mono);font-size:12px;line-height:1.8;padding:12px;background:var(--bg3);border-radius:8px;min-height:60px;">Click a lifecycle phase above to see details.</div>
    <div style="font-family:var(--mono);font-size:11px;color:var(--text3);margin-top:8px;">⚠️ Any phase can jump directly to Revocation if compromise is detected.</div>
  </div>

  <!-- DH MITM Detail -->
  <div class="viz-box">
    <div class="viz-title">⚔️ DH Man-in-the-Middle — Mallory Active Attacker</div>
    ${makePrimeInput('kmitm-p',23,'Prime (p)',70,'kmitmCompute()')}
    <div style="height:8px;"></div>
    <button class="btn btn-danger" onclick="kmitmCompute()" style="margin-top:8px;">🕵️ Run MITM Attack</button>
    <div id="kmitm-result" style="font-family:var(--mono);font-size:12px;line-height:2;margin-top:12px;"></div>
  </div>

  <!-- Shamir 3-Pass Protocol -->
  <div class="viz-box">
    <div class="viz-title">🔐 Shamir's Three-Pass Protocol — No Shared Key Needed</div>
    <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:12px;">Alice sends message to Bob without ever sharing a key. Uses commutative encryption: E_k(E_j(M)) = E_j(E_k(M))</div>
    <button class="btn btn-primary" onclick="shamirThreePass()" style="margin-bottom:12px;">▶ Simulate Protocol</button>
    <div id="shamir3-result" style="font-family:var(--mono);font-size:12px;line-height:2.2;"></div>
  </div>

  <!-- Conference Keys -->
  <div class="viz-box">
    <div class="viz-title">👥 Conference Key Distribution (3+ Users)</div>
    <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:12px;">Establishing a shared session key across a group simultaneously using a Key Distribution Center (KDC)</div>
    <div class="ctrl-row">
      <div class="ctrl-grp"><span class="ctrl-lbl">Members</span><input type="range" min="3" max="6" value="4" id="conf-n" oninput="document.getElementById('conf-nv').textContent=this.value;confKeyDraw()" style="width:80px;"><span id="conf-nv" style="font-family:var(--mono);color:var(--amber);">4</span></div>
      <button class="btn btn-primary" onclick="confKeyDraw()">🔑 Distribute Keys</button>
    </div>
    <div id="conf-result" style="font-family:var(--mono);font-size:11px;line-height:1.8;"></div>
  </div>`;
}

const LC_DESC={
  gen:{color:'var(--accent)',text:'Generation: Secure random key generation using CSPRNG (e.g., /dev/urandom). Key length selection (AES-256, RSA-4096). Entropy sources from hardware RNG and OS entropy pool. FIPS 140-3 certified generators required for government use.'},
  store:{color:'var(--accent2)',text:'Storage/Use: Keys stored in HSM (Hardware Security Module) or Trusted Execution Environment. Key wrapping with master KEK (Key Encryption Key). In-memory only during active use. Key usage counters and access logs maintained.'},
  backup:{color:'var(--teal)',text:'Backup: Encrypted backup copies stored in separate secure locations. M-of-N key splitting via Shamir Secret Sharing (e.g., 3-of-5 shares needed). Geographic distribution of shares. Annual recovery testing.'},
  update:{color:'var(--amber)',text:'Rekeying: Automatic key rotation on fixed schedule (90-365 days). Forward secrecy: new key cannot decrypt old ciphertext. Triggered by: time expiry, usage limits, or compromise suspicion. Old key kept briefly to decrypt in-flight data.'},
  revoke:{color:'var(--accent3)',text:'Revocation: Immediate invalidation on compromise. PKI: CRL (Certificate Revocation List) updated and OCSP responder notified. All certificates using this key revoked. Incident response activated. Forensic investigation begins.'},
  destroy:{color:'var(--red)',text:'Destruction: Cryptographic erasure (zeroization) — overwrite all key material with zeros. DoD 5220.22-M: 7-pass overwrite for HDDs. Physical destruction of hardware HSMs. Destruction certificates maintained for audit. NIST SP 800-88 guidelines followed.'}
};
function lifecycleSelect(id,color,el){if(!el)return;const d=LC_DESC[id];el.innerHTML=`<div style="color:${d.color};font-weight:700;margin-bottom:6px;">${d.text.split(':')[0]}</div><div style="color:var(--text2);">${d.text.split(':').slice(1).join(':')}</div>`;}

function kmitmCompute(){const p=getPrimeVal('kmitm-p')||23;const g=5;const a=Math.floor(Math.random()*(p-3))+2,b=Math.floor(Math.random()*(p-3))+2,m=Math.floor(Math.random()*(p-3))+2;const A=modPow(g,a,p),B=modPow(g,b,p),M=modPow(g,m,p);const sAM=modPow(M,a,p),sMB=modPow(M,b,p);const el=document.getElementById('kmitm-result');if(!el)return;el.innerHTML=`<div style="display:grid;grid-template-columns:1fr auto 1fr auto 1fr;gap:10px;align-items:start;">
  <div style="background:rgba(123,143,255,0.08);border:1px solid var(--accent2);border-radius:7px;padding:10px;">
    <div style="color:var(--accent2);font-weight:700;">👤 Alice</div>
    <div>secret a = ${a}</div>
    <div>sends A = g^a = ${A}</div>
    <div style="color:var(--red);">shared with Mallory = ${sAM}</div>
    <div style="color:var(--text3);font-size:10px;">(thinks it's with Bob)</div>
  </div>
  <div style="text-align:center;padding-top:20px;">
    <div style="color:var(--red);">←→</div>
    <div style="font-size:10px;color:var(--text3);">M sends<br>fake M</div>
  </div>
  <div style="background:rgba(255,95,126,0.08);border:1px solid var(--red);border-radius:7px;padding:10px;">
    <div style="color:var(--red);font-weight:700;">👿 Mallory</div>
    <div>secret m = ${m}</div>
    <div>M = g^m = ${M}</div>
    <div>K_Alice = ${sAM}</div>
    <div>K_Bob = ${sMB}</div>
    <div style="color:var(--red);font-weight:700;">READS ALL TRAFFIC</div>
  </div>
  <div style="text-align:center;padding-top:20px;">
    <div style="color:var(--red);">←→</div>
    <div style="font-size:10px;color:var(--text3);">M sends<br>fake M</div>
  </div>
  <div style="background:rgba(56,217,192,0.08);border:1px solid var(--teal);border-radius:7px;padding:10px;">
    <div style="color:var(--teal);font-weight:700;">👤 Bob</div>
    <div>secret b = ${b}</div>
    <div>sends B = g^b = ${B}</div>
    <div style="color:var(--red);">shared with Mallory = ${sMB}</div>
    <div style="color:var(--text3);font-size:10px;">(thinks it's with Alice)</div>
  </div>
</div><div style="background:rgba(255,95,126,0.06);border:1px solid rgba(255,95,126,0.2);border-radius:7px;padding:10px;margin-top:12px;font-size:11px;">✅ Prevention: Use authenticated DH (STS protocol), digital certificates, or pre-shared keys to bind public values to identities.</div>`;}

function shamirThreePass(){const el=document.getElementById('shamir3-result');if(!el)return;el.innerHTML='';const msg=42,p=107,ka=37,kb=61,kaInv=modInverse(ka,p-1),kbInv=modInverse(kb,p-1);const steps=[
  {actor:'Alice',desc:`Encrypts M with her key ka=${ka}: C₁ = M^ka mod p = ${msg}^${ka} mod ${p} = ${modPow(msg,ka,p)}`,highlight:false},
  {actor:'Alice→Bob',desc:`Sends C₁ = ${modPow(msg,ka,p)} (Bob cannot decrypt — he doesn't have ka)`,highlight:false},
  {actor:'Bob',desc:`Encrypts C₁ with his key kb=${kb}: C₂ = C₁^kb mod p = ${modPow(modPow(msg,ka,p),kb,p)} (doubly-locked)`,highlight:false},
  {actor:'Bob→Alice',desc:`Sends C₂ = ${modPow(modPow(msg,ka,p),kb,p)} back to Alice`,highlight:false},
  {actor:'Alice',desc:`Removes her lock using ka⁻¹=${kaInv}: C₃ = C₂^ka⁻¹ mod p = ${modPow(modPow(modPow(msg,ka,p),kb,p),kaInv,p)} (only Bob's lock remains)`,highlight:false},
  {actor:'Alice→Bob',desc:`Sends C₃ = ${modPow(modPow(modPow(msg,ka,p),kb,p),kaInv,p)}`,highlight:false},
  {actor:'Bob',desc:`Removes his lock: M = C₃^kb⁻¹ mod p = ${modPow(modPow(modPow(modPow(msg,ka,p),kb,p),kaInv,p),kbInv,p)} ✓ Matches M=${msg}!`,highlight:true},
];
steps.forEach((s,i)=>setTimeout(()=>{const d=document.createElement('div');d.style.cssText=`display:flex;gap:10px;padding:8px;background:${s.highlight?'rgba(90,240,196,0.08)':'var(--bg3)'};border:1px solid ${s.highlight?'rgba(90,240,196,0.3)':'var(--border)'};border-radius:6px;margin-bottom:6px;`;d.innerHTML=`<span style="color:var(--amber);min-width:90px;font-weight:700;">Pass ${i+1}</span><span style="color:var(--text3);min-width:80px;">[${s.actor}]</span><span style="color:${s.highlight?'var(--accent)':'var(--text2)'};">${s.desc}</span>`;el.appendChild(d);},simDelay(i*500)));}

function confKeyDraw(){const n=parseInt(document.getElementById('conf-n')?.value||4);const names=['Alice','Bob','Carol','Dave','Eve','Frank'].slice(0,n);const kdc='KDC';const sessionKey=Math.floor(Math.random()*9000)+1000;const el=document.getElementById('conf-result');if(!el)return;el.innerHTML=`<div style="margin-bottom:10px;"><span style="color:var(--text3);">Session key K_s = </span><span style="color:var(--accent);font-weight:700;">${sessionKey}</span> (generated by KDC)</div>${names.map((name,i)=>`<div style="padding:6px;background:var(--bg3);border-radius:5px;margin-bottom:5px;display:flex;gap:10px;align-items:center;"><span style="color:var(--amber);width:60px;font-weight:700;">${name}</span><span style="color:var(--text3);">←</span><span style="color:var(--text2);">{K_s, timestamp, nonce_${i+1}} encrypted with K_${name.toLowerCase()}</span><span style="color:var(--accent);">→ obtains K_s</span></div>`).join('')}<div style="margin-top:10px;padding:10px;background:rgba(90,240,196,0.06);border:1px solid rgba(90,240,196,0.2);border-radius:7px;font-size:11px;color:var(--text2);">All ${n} members now share K_s. No member can impersonate KDC. Nonces prevent replay attacks. Session expires with timestamp.</div>`;}
