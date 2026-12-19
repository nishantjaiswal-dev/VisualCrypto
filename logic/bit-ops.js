/* =========================================================
   UNIT 3: BIT-LEVEL COMPONENTS
   ========================================================= */
function buildBitOps(){
  document.getElementById('bitops-display').innerHTML=`
  <!-- P-Box Visualizer -->
  <div class="viz-box">
    <div class="viz-title">📦 P-Box (Permutation Box) Visualizer</div>
    <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:12px;">P-Boxes rearrange bits to spread one input bit's influence across multiple output bits — creating DIFFUSION</div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;">
      <div><div style="font-size:11px;color:var(--accent);font-family:var(--mono);margin-bottom:6px;font-weight:700;">STRAIGHT P-BOX</div><div id="pbox-straight" style="font-family:var(--mono);font-size:11px;"></div><div style="font-size:10px;color:var(--text3);margin-top:4px;">Input n bits → Output n bits. Bits rearranged 1:1</div></div>
      <div><div style="font-size:11px;color:var(--amber);font-family:var(--mono);margin-bottom:6px;font-weight:700;">EXPANSION P-BOX</div><div id="pbox-expand" style="font-family:var(--mono);font-size:11px;"></div><div style="font-size:10px;color:var(--text3);margin-top:4px;">Input 4 bits → Output 8 bits. Bits duplicated + shuffled</div></div>
      <div><div style="font-size:11px;color:var(--accent3);font-family:var(--mono);margin-bottom:6px;font-weight:700;">COMPRESSION P-BOX</div><div id="pbox-compress" style="font-family:var(--mono);font-size:11px;"></div><div style="font-size:10px;color:var(--text3);margin-top:4px;">Input 8 bits → Output 4 bits. Bits selected + shuffled</div></div>
    </div>
    <div class="ctrl-row" style="margin-top:12px;">
      <div class="ctrl-grp"><span class="ctrl-lbl">Input (8-bit binary)</span><input class="ctrl-in" id="pbox-in" value="10110100" oninput="pboxUpdate()" style="width:110px;font-family:var(--mono);"></div>
      <button class="btn btn-primary" onclick="pboxUpdate()">Apply P-Boxes</button>
    </div>
    <div id="pbox-result" style="font-family:var(--mono);font-size:12px;margin-top:8px;"></div>
  </div>

  <!-- S-Box Visualizer -->
  <div class="viz-box">
    <div class="viz-title">🔀 S-Box (Substitution Box) Visualizer</div>
    <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:12px;">S-Boxes provide non-linear substitution — creating CONFUSION. Key bits are mixed with data via XOR before S-box lookup.</div>
    <div class="ctrl-row">
      <div class="ctrl-grp"><span class="ctrl-lbl">Input nibble (0-15)</span><input type="range" min="0" max="15" value="5" id="sbox-in" oninput="document.getElementById('sbox-inv').textContent=this.value;sboxUpdate()" style="width:80px;"><span id="sbox-inv" style="font-family:var(--mono);color:var(--amber);">5</span></div>
      <button class="btn btn-primary" onclick="sboxUpdate()">Substitute</button>
    </div>
    <div style="display:flex;gap:3px;flex-wrap:wrap;margin-bottom:10px;" id="sbox-grid-mini"></div>
    <div id="sbox-result" style="font-family:var(--mono);font-size:12px;"></div>
    <div style="font-size:11px;color:var(--text3);font-family:var(--mono);margin-top:8px;">Non-linearity prevents algebraic attacks. DES uses 8 distinct 6→4-bit S-boxes. AES uses one 8→8-bit S-box.</div>
  </div>

  <!-- Confusion vs Diffusion -->
  <div class="viz-box">
    <div class="viz-title">⚖️ Confusion vs Diffusion (Shannon's Principles)</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      <div style="background:rgba(255,107,157,0.06);border:1px solid rgba(255,107,157,0.2);border-radius:7px;padding:12px;">
        <div style="color:var(--accent3);font-weight:700;margin-bottom:8px;font-size:13px;">🔀 CONFUSION</div>
        <div style="font-family:var(--mono);font-size:11px;color:var(--text2);line-height:1.8;">
          <div>• Obscures relationship between key and ciphertext</div>
          <div>• Achieved by S-Boxes (non-linear substitution)</div>
          <div>• Each ciphertext bit depends on several key bits</div>
          <div>• Makes statistical analysis of key very hard</div>
          <div style="margin-top:6px;color:var(--accent3);">Tool: S-Boxes → XOR with key → S-Box output</div>
        </div>
      </div>
      <div style="background:rgba(123,143,255,0.06);border:1px solid rgba(123,143,255,0.2);border-radius:7px;padding:12px;">
        <div style="color:var(--accent2);font-weight:700;margin-bottom:8px;font-size:13px;">📦 DIFFUSION</div>
        <div style="font-family:var(--mono);font-size:11px;color:var(--text2);line-height:1.8;">
          <div>• Spreads plaintext statistics across ciphertext</div>
          <div>• Achieved by P-Boxes (permutations) and MixColumns</div>
          <div>• Changing 1 input bit → ~50% output bits change</div>
          <div>• Destroys frequency analysis attacks</div>
          <div style="margin-top:6px;color:var(--accent2);">Tool: P-Boxes → MixColumns → ShiftRows</div>
        </div>
      </div>
    </div>
    <div style="margin-top:12px;">
      <div class="ctrl-row">
        <div class="ctrl-grp"><span class="ctrl-lbl">Input (8-bit)</span><input class="ctrl-in" id="cd-in" value="10110100" style="width:100px;font-family:var(--mono);"></div>
        <button class="btn btn-primary" onclick="cdDemo()">▶ Show Avalanche</button>
      </div>
      <div id="cd-result" style="font-family:var(--mono);font-size:11px;line-height:2;"></div>
    </div>
  </div>

  <!-- SPN vs Feistel -->
  <div class="viz-box">
    <div class="viz-title">🏗️ Substitution-Permutation Network (SPN) Architecture</div>
    <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:12px;">SPN: Input → (XOR Round Key → S-Boxes → P-Box) × rounds → Output. Used by AES, contrasts with Feistel (DES).</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      <div>
        <div style="font-size:11px;font-weight:700;color:var(--accent);margin-bottom:8px;">SPN (AES style)</div>
        <div id="spn-anim" style="font-family:var(--mono);font-size:11px;"></div>
        <button class="btn btn-primary" onclick="animSPN()" style="margin-top:8px;">▶ Animate SPN</button>
      </div>
      <div>
        <div style="font-size:11px;font-weight:700;color:var(--amber);margin-bottom:8px;">Feistel (DES style)</div>
        <div id="feistel-struct" style="font-family:var(--mono);font-size:11px;"></div>
        <button class="btn btn-primary" onclick="animFeistelStruct()" style="margin-top:8px;">▶ Animate Feistel</button>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px;font-family:var(--mono);font-size:11px;">
      <div style="padding:8px;background:var(--bg3);border-radius:6px;"><div style="color:var(--accent);font-weight:700;">SPN Pros</div>Invertible with different circuit. Full block transformed each round. Generally faster with hardware. AES (128/192/256-bit).</div>
      <div style="padding:8px;background:var(--bg3);border-radius:6px;"><div style="color:var(--amber);font-weight:700;">Feistel Pros</div>Same circuit for encrypt/decrypt (just reverse key schedule). Half block per round — gentler diffusion. DES/3DES, Blowfish, Twofish.</div>
    </div>
  </div>`;

  pboxUpdate();sboxUpdate();drawFeistelStruct();drawSPN();
}

// Simple DES S-box 1 (6-bit in, 4-bit out)
const SBOX1=[14,4,13,1,2,15,11,8,3,10,6,12,5,9,0,7];
function sboxUpdate(){const inp=parseInt(document.getElementById('sbox-in')?.value||5);const out=SBOX1[inp%16];const grid=document.getElementById('sbox-grid-mini');if(grid){grid.innerHTML='';SBOX1.forEach((v,i)=>{const d=document.createElement('div');d.style.cssText=`width:28px;height:28px;border-radius:3px;display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:10px;font-weight:700;border:${i===inp?'2px':'1px'} solid ${i===inp?'var(--accent3)':'var(--border)'};background:${i===inp?'rgba(255,107,157,0.25)':'var(--bg3)'};color:${i===inp?'var(--accent3)':'var(--text3)'};`;d.textContent=v.toString(16).toUpperCase();grid.appendChild(d);});}const res=document.getElementById('sbox-result');if(res)res.innerHTML=`Input: <span style="color:var(--accent2)">${inp}</span> (${inp.toString(2).padStart(4,'0')}) → S-Box → Output: <span style="color:var(--accent3)">${out}</span> (${out.toString(2).padStart(4,'0')})<br>Bit change: ${(inp^out).toString(2).padStart(4,'0').split('').filter(b=>b==='1').length} of 4 bits differ (non-linear ✓)`;}

const PERM8=[7,5,3,1,6,4,2,0];// straight permutation
function pboxUpdate(){const inp=document.getElementById('pbox-in')?.value||'10110100';const bits=inp.replace(/[^01]/g,'').padEnd(8,'0').slice(0,8).split('').map(Number);// straight
  const straight=PERM8.map(i=>bits[i]);document.getElementById('pbox-straight').innerHTML=`In:  ${bits.join('')}<br>Out: ${straight.join('')}`;
  // expansion: 4 bits → 8 bits (duplicate some)
  const b4=bits.slice(0,4);const exp=[b4[0],b4[1],b4[1],b4[2],b4[2],b4[3],b4[3],b4[0]];document.getElementById('pbox-expand').innerHTML=`In:  ${b4.join('')}<br>Out: ${exp.join('')}`;
  // compression: 8 bits → 4 bits (pick certain positions)
  const comp=[bits[1],bits[3],bits[5],bits[7]];document.getElementById('pbox-compress').innerHTML=`In:  ${bits.join('')}<br>Out: ${comp.join('')}`;
  const res=document.getElementById('pbox-result');if(res)res.innerHTML=`Straight: <span style="color:var(--accent)">${straight.join('')}</span> | Expansion: <span style="color:var(--amber)">${exp.join('')}</span> | Compression: <span style="color:var(--accent3)">${comp.join('')}</span>`;}

function cdDemo(){const inp=document.getElementById('cd-in')?.value||'10110100';const bits=inp.replace(/[^01]/g,'').padEnd(8,'0').slice(0,8);const el=document.getElementById('cd-result');if(!el)return;// flip bit 0 and show how output changes
  const flipped=bits[0]==='1'?'0'+bits.slice(1):'1'+bits.slice(1);const fakeEnc=(b)=>b.split('').map((x,i)=>(parseInt(x)^parseInt(b[(i+3)%8])).toString()).join('');const o1=fakeEnc(bits),o2=fakeEnc(flipped);let diff=0;for(let i=0;i<8;i++)if(o1[i]!==o2[i])diff++;el.innerHTML=`Input:   <span style="color:var(--accent2)">${bits}</span><br>Flipped: <span style="color:var(--accent3)">${flipped}</span> (1 bit changed)<br>Output1: <span style="color:var(--accent)">${o1}</span><br>Output2: <span style="color:var(--accent)">${o2}</span><br><span style="color:var(--red);">Bits changed: ${diff}/8 = ${(diff/8*100).toFixed(0)}%</span> — Avalanche effect!`;}

function drawSPN(){const el=document.getElementById('spn-anim');if(!el)return;el.innerHTML=['Input block [PLAINTEXT]','  ↓','XOR with Round Key K₁','  ↓','S-Boxes (4 × 4-bit S-boxes)','  ↓','P-Box (permutation)','  ↓','XOR with Round Key K₂','  ↓','S-Boxes','  ↓','P-Box','  ↓','XOR with Round Key K₃','  ↓','Output [CIPHERTEXT]'].map((line,i)=>`<div style="color:${line.includes('S-Box')?'var(--accent3)':line.includes('P-Box')?'var(--accent2)':line.includes('XOR')?'var(--amber)':line.includes('↓')?'var(--text3)':'var(--text)'}">${line}</div>`).join('');}
function drawFeistelStruct(){const el=document.getElementById('feistel-struct');if(!el)return;el.innerHTML=['Input [L₀ | R₀]','  ↓','L₁ = R₀','R₁ = L₀ ⊕ f(R₀, K₁)','  ↓','L₂ = R₁','R₂ = L₁ ⊕ f(R₁, K₂)','  ↓','... (16 rounds for DES)','  ↓','Output [R₁₆ | L₁₆]'].map((line,i)=>`<div style="color:${line.includes('f(')&&line.includes('K')?'var(--amber)':line.includes('↓')?'var(--text3)':'var(--text)'}">${line}</div>`).join('');}
function animSPN(){const el=document.getElementById('spn-anim');if(!el)return;const lines=el.querySelectorAll('div');lines.forEach((l,i)=>setTimeout(()=>{l.style.background='rgba(90,240,196,0.1)';setTimeout(()=>l.style.background='', simDelay(300));},i*150));}
function animFeistelStruct(){const el=document.getElementById('feistel-struct');if(!el)return;const lines=el.querySelectorAll('div');lines.forEach((l,i)=>setTimeout(()=>{l.style.background='rgba(255,179,71,0.1)';setTimeout(()=>l.style.background='', simDelay(300));},i*150));}
