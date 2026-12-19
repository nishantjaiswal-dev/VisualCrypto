/* =========================================================
   GLOBAL UTILITIES
   ========================================================= */
// Speed control: 1=slowest(800ms), 5=fastest(80ms)
function simDelay(base){const v=parseInt(document.getElementById('sim-speed')?.value||3);const mult=[8,4,2,1,0.4][v-1];return Math.round((base||400)*mult);}
function updateSpeedLabel(){const v=parseInt(document.getElementById('sim-speed')?.value||3);const labels=['¼×','½×','1×','2×','5×'];const lbl=document.getElementById('speed-lbl');if(lbl)lbl.textContent=labels[v-1];}
function isPrime(n){if(n<2)return false;if(n===2)return true;if(n%2===0)return false;for(let i=3;i<=Math.sqrt(n);i+=2)if(n%i===0)return false;return true;}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);return b===0?a:gcd(b,a%b);}
function modInverse(a,m){if(m<=0)return NaN;a=((a%m)+m)%m;let[or,r]=[a,m],[os,s]=[1,0];while(r!==0){const q=Math.floor(or/r);[or,r]=[r,or-q*r];[os,s]=[s,os-q*s];}if(or!==1)return NaN;return((os%m)+m)%m;}
function modPow(base,exp,mod){const m=BigInt(mod),e=BigInt(exp);if(m<=0n||e<0n)return NaN;let r=1n,b=((BigInt(base)%m)+m)%m,x=e;while(x>0n){if(x%2n===1n)r=r*b%m;x=x/2n;b=b*b%m;}return Number(r);}
function readInt(id,fallback){const raw=document.getElementById(id)?.value;if(raw===undefined||raw==='')return fallback;const v=parseInt(raw,10);return Number.isNaN(v)?fallback:v;}
const PRIMES=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541];
function nextPrime(n){let x=n+1;while(!isPrime(x))x++;return x;}
function prevPrime(n){let x=n-1;while(x>1&&!isPrime(x))x--;return x<2?2:x;}
function rndPrime(){return PRIMES[Math.floor(Math.random()*PRIMES.length)];}

function makePrimeInput(id,defaultVal,label,width,onchange){
  return `<div style="display:flex;flex-direction:column;gap:2px;">
    <div class="ctrl-lbl">${label} <span style="color:var(--accent);font-size:9px;">[prime]</span></div>
    <div style="display:flex;align-items:center;gap:4px;">
      <button onclick="adjPrime('${id}',-1)" style="background:var(--bg3);border:1px solid var(--border);color:var(--text2);border-radius:4px;width:22px;height:28px;cursor:pointer;font-size:14px;font-family:var(--mono);">‹</button>
      <input type="number" class="ctrl-in prime-input" id="${id}" value="${defaultVal}" style="width:${width||65}px;" oninput="validatePrime('${id}');${onchange||''}">
      <button onclick="adjPrime('${id}',1)" style="background:var(--bg3);border:1px solid var(--border);color:var(--text2);border-radius:4px;width:22px;height:28px;cursor:pointer;font-size:14px;font-family:var(--mono);">›</button>
    </div>
    <div class="prime-hint ok" id="${id}-hint">✓ prime</div>
    <div class="prime-suggest" id="${id}-suggest"></div>
  </div>`;
}
function validatePrime(id){
  const el=document.getElementById(id);const hint=document.getElementById(id+'-hint');const sug=document.getElementById(id+'-suggest');
  if(!el||!hint)return;const v=parseInt(el.value);
  if(!v||v<2){el.className='ctrl-in prime-input invalid';hint.className='prime-hint err';hint.textContent='✗ enter a prime';if(sug)sug.innerHTML='';return;}
  if(isPrime(v)){el.className='ctrl-in prime-input valid';hint.className='prime-hint ok';hint.textContent='✓ prime';if(sug)sug.innerHTML='';}
  else{el.className='ctrl-in prime-input invalid';hint.className='prime-hint err';hint.textContent='✗ not prime';
    const p=prevPrime(v),n=nextPrime(v);
    if(sug)sug.innerHTML=`<span style="font-size:10px;color:var(--text3);font-family:var(--mono);">Try:</span><button class="p-btn" onclick="document.getElementById('${id}').value=${p};validatePrime('${id}')">${p}</button><button class="p-btn" onclick="document.getElementById('${id}').value=${n};validatePrime('${id}')">${n}</button>`;}
}
function adjPrime(id,dir){const el=document.getElementById(id);const v=parseInt(el.value)||2;el.value=dir>0?nextPrime(v):prevPrime(v);validatePrime(id);el.dispatchEvent(new Event('input'));}
function getPrimeVal(id){const v=parseInt(document.getElementById(id)?.value);return isPrime(v)?v:null;}
