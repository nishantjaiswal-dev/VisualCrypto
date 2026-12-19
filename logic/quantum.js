/* =========================================================
   QUANTUM
   ========================================================= */
function buildQuantum(){document.getElementById('quantum-display').innerHTML=`<div class="theory-box"><h4>📖 Theory — Quantum Cryptography</h4><p><span class="t-tag secure">Post-Quantum</span> Shor's algorithm (1994) breaks RSA and ECC in polynomial time on a quantum computer. Grover's gives a √ speedup on search, halving effective symmetric key lengths.</p><p class="t-formula">Shor: O((log n)³) vs classical O(exp(n^(1/3))) · Grover: O(2^(n/2)) search · BB84 QKD: no-cloning theorem → detectable eavesdropping</p><p><strong>NIST PQC standards (2024):</strong> CRYSTALS-Kyber (lattice KEM), CRYSTALS-Dilithium (lattice signatures), FALCON, SPHINCS+ (hash-based). Lattice problems (shortest/closest vector) have no known quantum speedup — believed post-quantum secure.</p></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;"><div class="viz-box" style="border-color:rgba(167,139,250,0.3);"><div class="viz-title" style="color:var(--violet);">⚛️ BB84 QKD</div><button class="btn btn-violet" onclick="runBB84()" style="margin-bottom:12px;">▶ Run Protocol</button><div id="bb84-alice" class="bb84-row"></div><div style="font-size:10px;color:var(--text3);margin:4px 0;font-family:var(--mono);">Alice's qubits</div><div id="bb84-bob" class="bb84-row"></div><div style="font-size:10px;color:var(--text3);margin:4px 0;font-family:var(--mono);">Bob's measurements</div><div id="bb84-key" class="bb84-row"></div><div style="font-size:10px;color:var(--text3);margin:4px 0;font-family:var(--mono);">Shared key (matching bases)</div><div id="bb84-stats" style="font-family:var(--mono);font-size:11px;margin-top:8px;"></div></div><div class="viz-box" style="border-color:rgba(167,139,250,0.3);"><div class="viz-title" style="color:var(--violet);">💥 Shor's Algorithm</div><div class="ctrl-row"><div class="ctrl-grp"><span class="ctrl-lbl">Factor n=</span><input class="ctrl-in" id="shor-n" value="15" style="width:70px;"></div><button class="btn btn-violet" onclick="shorSimulate()">⚡ Factor</button></div><div id="shor-steps" style="font-family:var(--mono);font-size:11px;line-height:2;"></div></div><div class="viz-box" style="border-color:rgba(167,139,250,0.3);grid-column:1/-1;"><div class="viz-title" style="color:var(--violet);">🛡️ Post-Quantum NIST Standards (2024)</div><div style="font-family:var(--mono);font-size:11px;">${[{n:'CRYSTALS-Kyber',t:'Key Encapsulation (lattice)',s:'🟢 NIST Standard'},{n:'CRYSTALS-Dilithium',t:'Digital Signatures (lattice)',s:'🟢 NIST Standard'},{n:'FALCON',t:'Signatures (NTRU lattice)',s:'🟢 NIST Standard'},{n:'SPHINCS+',t:'Hash-based signatures',s:'🟢 NIST Standard'},{n:'NTRU',t:'Lattice-based encryption',s:'🟡 Candidate'},{n:'McEliece',t:'Code-based encryption',s:'🟡 Candidate'}].map(a=>`<div style="padding:5px 0;border-bottom:1px solid var(--border);display:flex;gap:8px;"><span style="color:var(--violet);width:160px;">${a.n}</span><span style="color:var(--text3);flex:1;">${a.t}</span><span>${a.s}</span></div>`).join('')}</div></div></div>`;}
function runBB84(){const N=12;const ab=Array.from({length:N},()=>Math.random()>.5?'+':'×');const aBits=Array.from({length:N},()=>Math.random()>.5?1:0);const bb=Array.from({length:N},()=>Math.random()>.5?'+':'×');const bBits=aBits.map((b,i)=>ab[i]===bb[i]?b:Math.random()>.5?1:0);const renderRow=(id,items)=>{const el=document.getElementById(id);if(!el)return;el.innerHTML='';items.forEach(({label,cls})=>{const d=document.createElement('div');d.className='bb84-bit '+cls;d.textContent=label;el.appendChild(d);});};renderRow('bb84-alice',aBits.map((b,i)=>({label:ab[i]==='+'?b?'↕':'↔':b?'↗':'↘',cls:'rectilinear'})));renderRow('bb84-bob',bBits.map((b,i)=>({label:bb[i]==='+'?b?'↕':'↔':b?'↗':'↘',cls:ab[i]===bb[i]?'match':'diagonal'})));const keyBits=aBits.filter((_,i)=>ab[i]===bb[i]);renderRow('bb84-key',aBits.map((b,i)=>ab[i]===bb[i]?{label:b.toString(),cls:'match'}:{label:'✗',cls:'discard'}));const stats=document.getElementById('bb84-stats');if(stats)stats.innerHTML=`Matching: <span style="color:var(--amber)">${keyBits.length}/${N}</span> | Key: <span style="color:var(--accent)">${keyBits.join('')}</span>`;}
function shorSimulate(){
  const n=readInt('shor-n',15);
  const el=document.getElementById('shor-steps');if(!el)return;el.innerHTML='';
  let factors='';let p1=0,p2=0;
  for(let i=2;i<=Math.sqrt(n);i++){if(n%i===0){p1=i;p2=n/i;factors=i+' × '+(n/i);break;}}
  if(!factors){if(n<2){factors='invalid input';}else{factors=n+' (prime—Shor\'s not needed)';p1=1;p2=n;}}
  let a=2,r=1,foundEven=false;
  if(n>3&&p1>1){
    for(let cand=2;cand<n;cand++){
      if(gcd(cand,n)!==1)continue;
      let cur=cand%n,ord=1;
      while(cur!==1&&ord<=n){cur=(cur*cand)%n;ord++;}
      if(ord%2===0&&modPow(cand,ord/2,n)!==n-1){a=cand;r=ord;foundEven=true;break;}
    }
  }
  const half=foundEven?modPow(a,r/2,n):0;
  const f1=foundEven?gcd(half-1,n):p1,f2=foundEven?gcd(half+1,n):p2;
  const msgs=[
    'n = '+n+(p1>1?' = '+factors:''),
    'Step 1: Pick a = '+a+', gcd(a,n) = '+gcd(a,n)+' ✓',
    foundEven?'Step 2: Quantum phase estimation finds even period r = '+r+' (a^r ≡ 1 mod n)':'Step 2: Trivial/prime case — no non-trivial even period needed',
    foundEven?'Step 3: gcd('+a+'^'+(r/2)+'−1, '+n+') = '+f1+', gcd('+a+'^'+(r/2)+'+1, '+n+') = '+f2:'Step 3: Direct factor check complete',
    'Factors: <span style="color:var(--accent);font-weight:700;">'+factors+'</span> ✓',
    'Classical: O(exp(n^(1/3))) | Quantum: O((log n)³) ✓'
  ];
  msgs.forEach((s,i)=>setTimeout(()=>{const d=document.createElement('div');d.innerHTML='<span style="color:'+(i>=4?'var(--red)':'var(--text2)')+';">'+s+'</span>';el.appendChild(d);},simDelay(i*500)));
}
