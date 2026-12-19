/* =========================================================
   UNIT 1: SECURITY FOUNDATIONS
   ========================================================= */
function buildFoundations(){
  document.getElementById('foundations-display').innerHTML=`
  <!-- CIA Triad -->
  <div class="viz-box"><div class="viz-title">CIA Triad — Core Security Properties</div>
    <div style="display:flex;gap:20px;justify-content:center;flex-wrap:wrap;margin-bottom:16px;" id="cia-circles"><div class="cia-circle" style="background:rgba(90,240,196,0.08);border-color:var(--accent);" onclick="ciaSelect('C')"><div style="font-size:22px;"></div><div style="font-size:12px;font-weight:700;color:var(--accent);">Confidentiality</div><div style="font-size:10px;color:var(--text3);">Only authorized</div>
      </div>
      <div class="cia-circle" style="background:rgba(123,143,255,0.08);border-color:var(--accent2);" onclick="ciaSelect('I')"><div style="font-size:22px;"></div><div style="font-size:12px;font-weight:700;color:var(--accent2);">Integrity</div><div style="font-size:10px;color:var(--text3);">Data unaltered</div>
      </div>
      <div class="cia-circle" style="background:rgba(255,179,71,0.08);border-color:var(--amber);" onclick="ciaSelect('A')"><div style="font-size:22px;"></div><div style="font-size:12px;font-weight:700;color:var(--amber);">Availability</div><div style="font-size:10px;color:var(--text3);">Always accessible</div>
      </div>
    </div>
    <div id="cia-detail" style="font-family:var(--mono);font-size:12px;line-height:1.8;padding:12px;background:var(--bg3);border-radius:8px;">Click a circle to learn more about each property.</div>
  </div>
  <!-- Security Services vs Mechanisms -->
  <div class="viz-box"><div class="viz-title">Security Services vs Mechanisms</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;"><div><div style="font-size:11px;font-weight:700;color:var(--accent);margin-bottom:8px;font-family:var(--mono);">SERVICES (What is achieved)</div>
        ${['Non-repudiation — Cannot deny actions','Access Control — Limit who can do what','Authentication — Verify identity','Confidentiality — Keep data secret','Integrity — Detect alterations','Availability — Ensure uptime'].map(s=>`<div style="padding:5px 8px;background:rgba(90,240,196,0.06);border:1px solid rgba(90,240,196,0.15);border-radius:4px;margin-bottom:4px;font-family:var(--mono);font-size:11px;color:var(--text2);">${s}</div>`).join('')}
      </div>
      <div><div style="font-size:11px;font-weight:700;color:var(--accent2);margin-bottom:8px;font-family:var(--mono);">MECHANISMS (How it's done)</div>
        ${['Encipherment — Symmetric/Asymmetric','Digital Signatures — Hash + private key','Access Control Lists — Permissions','Data Integrity — MACs and checksums','Traffic Padding — Obscure patterns','Notarization — Trusted third party'].map(s=>`<div style="padding:5px 8px;background:rgba(123,143,255,0.06);border:1px solid rgba(123,143,255,0.15);border-radius:4px;margin-bottom:4px;font-family:var(--mono);font-size:11px;color:var(--text2);">${s}</div>`).join('')}
      </div>
    </div>
  </div>
  <!-- Cryptanalysis Attack Models -->
  <div class="viz-box"><div class="viz-title">Formal Cryptanalysis Attack Models</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">${[
        {name:'Ciphertext-Only Attack (COA)',abbr:'COA',color:'var(--accent)',capability:'Only intercepted ciphertext available',example:'Attacker sees: KHOOR ZRUOG KDSS\\ — must guess key',strength:'Weakest attacker capability'},
        {name:'Known-Plaintext Attack (KPA)',abbr:'KPA',color:'var(--accent2)',capability:'Has pairs of (plaintext, ciphertext)',example:'Has: (HELLO → KHOOR), (WORLD → ZRUOG) — finds key',strength:'Medium capability — key leaks possible'},
        {name:'Chosen-Plaintext Attack (CPA)',abbr:'CPA',color:'var(--amber)',capability:'Can encrypt arbitrary plaintexts',example:'Sends: AAAA→cipher, BBBB→cipher — probes structure',strength:'Strong — attacker controls oracle'},
        {name:'Chosen-Ciphertext Attack (CCA)',abbr:'CCA',color:'var(--red)',capability:'Can decrypt arbitrary ciphertexts',example:'RSA PKCS#1 v1.5 vulnerable to Bleichenbacher CCA',strength:'Strongest — adaptive decryption oracle'},
      ].map(m=>`
        <div style="background:var(--bg3);border:1px solid var(--border);border-left:3px solid ${m.color};border-radius:7px;padding:12px;"><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;"><span style="background:${m.color}22;color:${m.color};padding:2px 7px;border-radius:4px;font-family:var(--mono);font-size:10px;font-weight:700;">${m.abbr}</span>
            <span style="font-size:12px;font-weight:700;color:var(--text);">${m.name}</span>
          </div>
          <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:4px;">${m.capability}</div>
          <div style="font-size:11px;color:var(--text3);font-family:var(--mono);margin-bottom:4px;">${m.example}</div>
          <div style="font-size:10px;color:${m.color};font-family:var(--mono);">${m.strength}</div>
        </div>`).join('')}
    </div>
  </div>
  <!-- Dancing Men Cipher -->
  <div class="viz-box"><div class="viz-title">Sherlock Holmes — Dancing Men Cipher</div>
    <div style="font-size:11px;color:var(--text2);font-family:var(--mono);margin-bottom:12px;">Sir Arthur Conan Doyle's stick-figure substitution cipher from "The Adventure of the Dancing Men" (1903)</div>
    <div class="ctrl-row"><div class="ctrl-grp"><span class="ctrl-lbl">Message</span><input class="ctrl-in" id="dm-in" value="HELLO" oninput="dmUpdate()" style="width:120px;"></div>
      <button class="btn btn-primary" onclick="dmUpdate()">Encode</button>
    </div>
    <div id="dm-canvas" style="padding:12px;background:var(--bg3);border-radius:8px;border:1px solid var(--border);min-height:80px;font-family:var(--mono);font-size:12px;line-height:2;"></div>
    <div style="margin-top:10px;font-family:var(--mono);font-size:11px;color:var(--text3);">Each letter = unique stick figure pose. A flag = end of word. Used frequency analysis by Holmes to crack the cipher.</div>
    <div id="dm-freq" style="margin-top:8px;font-family:var(--mono);font-size:11px;"></div>
  </div>`;
}
const CIA_INFO={
  C:{title:'Confidentiality',color:'var(--accent)',desc:'Ensures information is accessible only to those authorized to access it. Mechanisms: Encryption (AES, RSA), Access Controls (ACLs, RBAC), Steganography. Violated by: Eavesdropping, traffic analysis, social engineering.',examples:'HTTPS, VPN, disk encryption, sealed envelopes'},
  I:{title:'Integrity',color:'var(--accent2)',desc:'Ensures data has not been modified in an unauthorized manner, either in transit or at rest. Mechanisms: Hashing (SHA-256), MACs (HMAC), Digital Signatures, Version control. Violated by: Man-in-the-Middle, bit-flipping, injection attacks.',examples:'File checksums, git commit hashes, HMAC on API requests'},
  A:{title:'Availability',color:'var(--amber)',desc:'Ensures authorized users have reliable and timely access to resources. Mechanisms: Redundancy, load balancing, DDoS mitigation, backups, failover. Violated by: DDoS attacks, ransomware, hardware failure, resource exhaustion.',examples:'CDNs, RAID arrays, backup systems, SLAs'}
};
function ciaSelect(type){const d=document.getElementById('cia-detail');if(!d)return;const i=CIA_INFO[type];d.innerHTML=`<div style="color:${i.color};font-weight:700;font-size:13px;margin-bottom:6px;">${i.title}</div><div style="color:var(--text2);margin-bottom:6px;">${i.desc}</div><div style="color:var(--text3);">Real-world examples: ${i.examples}</div>`;}

function dmSvg(ch){const idx=ch.charCodeAt(0)-65;const la=[[-9,-4],[-9,2],[-7,-9],[-10,0],[-8,-7]][idx%5];const ra=[[9,-4],[9,2],[7,-9],[10,0],[8,-7]][Math.floor(idx/5)%5];const ll=[[-6,12],[-3,13],[-8,10]][idx%3];const rl=[[6,12],[3,13],[8,10]][Math.floor(idx/3)%3];const flag=idx%2===1?'<line x1="18" y1="6" x2="23" y2="3" stroke="var(--amber)" stroke-width="1.5"/>':'';return `<svg width="28" height="36" viewBox="-14 -16 28 36" style="display:inline-block;vertical-align:middle;" title="${ch}"><circle cx="0" cy="-9" r="3.2" fill="none" stroke="var(--accent)" stroke-width="1.6"/><line x1="0" y1="-5.8" x2="0" y2="5" stroke="var(--accent)" stroke-width="1.6"/><line x1="0" y1="-2" x2="${la[0]}" y2="${la[1]}" stroke="var(--accent2)" stroke-width="1.6"/><line x1="0" y1="-2" x2="${ra[0]}" y2="${ra[1]}" stroke="var(--accent2)" stroke-width="1.6"/><line x1="0" y1="5" x2="${ll[0]}" y2="${ll[1]}" stroke="var(--accent)" stroke-width="1.6"/><line x1="0" y1="5" x2="${rl[0]}" y2="${rl[1]}" stroke="var(--accent)" stroke-width="1.6"/>${flag}</svg>`;}
function dmUpdate(){const inp=(document.getElementById('dm-in')?.value||'HELLO').toUpperCase().replace(/[^A-Z]/g,'');const el=document.getElementById('dm-canvas');if(!el)return;const freq={};for(const c of inp)freq[c]=(freq[c]||0)+1;el.innerHTML=inp.split('').map(c=>`<span title="${c}" style="display:inline-flex;flex-direction:column;align-items:center;margin:2px 4px;cursor:help;">${dmSvg(c)}</span>`).join('');const freqEl=document.getElementById('dm-freq');if(freqEl){const sorted=Object.entries(freq).sort((a,b)=>b[1]-a[1]);freqEl.innerHTML='<div style="color:var(--text3);margin-bottom:4px;">Frequency analysis:</div>'+sorted.map(([c,n])=>`<span style="color:var(--accent);margin-right:10px;">${c}:${n}</span>`).join('');}}
