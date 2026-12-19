function buildECC(c){
  c.innerHTML=`<div class="sim-header"><div><div class="sim-title">📈 Elliptic Curve Cryptography</div><div class="sim-sub">Point operations over finite fields · y²=x³+ax+b</div></div></div>
  <div class="sim-body">
    <div class="theory-box"><h4>📖 Theory — Elliptic Curve Cryptography</h4><p><span class="t-tag asym">Asymmetric</span><span class="t-tag secure">Secure</span> Uses algebraic structure of elliptic curves over finite fields. Security relies on ECDLP: given P and Q=kP, finding k is computationally infeasible.</p><p class="t-formula">Curve: y²=x³+ax+b (mod p) · Point add: λ=(y₂−y₁)/(x₂−x₁) mod p · kP via double-and-add</p><p>256-bit ECC ≈ 3072-bit RSA — 10× smaller keys for equal security. Used in Bitcoin (secp256k1), TLS (P-256, X25519), and Signal (Curve25519). Point doubling uses the tangent slope; point addition uses the secant slope — both operations stay on the curve.</p></div>
    <div class="ctrl-row">
      <div class="ctrl-grp"><span class="ctrl-lbl">a</span><input class="ctrl-in" id="ec-a" value="-1" style="width:55px;" oninput="eccDraw()"></div>
      <div class="ctrl-grp"><span class="ctrl-lbl">b</span><input class="ctrl-in" id="ec-b" value="1" style="width:55px;" oninput="eccDraw()"></div>
      ${makePrimeInput('ec-p',17,'Field prime p',70,'eccDraw()')}
      <button class="btn btn-primary" onclick="eccDraw()">⟳ Draw</button>
    </div>
    <div class="viz-box">
      <div class="viz-title">📈 Curve y²=x³+ax+b — Real Shape &amp; Finite Field Points</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start;">
        <div>
          <div style="font-size:10px;color:var(--text3);font-family:var(--mono);margin-bottom:4px;">Real curve (ℝ) — shape reference</div>
          <canvas id="ec-real" width="240" height="220" class="ecc-canvas" style="width:100%;"></canvas>
        </div>
        <div>
          <div style="font-size:10px;color:var(--text3);font-family:var(--mono);margin-bottom:4px;">Finite field F_p — integer points</div>
          <canvas id="ec-canvas" width="240" height="220" class="ecc-canvas" style="width:100%;"></canvas>
        </div>
      </div>
      <div id="ec-point-list" style="margin-top:10px;font-family:var(--mono);font-size:11px;color:var(--text2);line-height:1.8;"></div>
    </div>
    <div class="viz-box"><div class="viz-title">➕ Point Addition Demo</div><div id="ec-ops" style="font-family:var(--mono);font-size:12px;line-height:2;"></div></div>
    <div class="info-box"><h3>ℹ️ Elliptic Curve Cryptography</h3><p>ECC provides equivalent security to RSA with ~6× smaller keys (256-bit ECC ≈ 3072-bit RSA). The curve over finite field F_p forms a group under point addition. ECDH replaces DH, ECDSA replaces DSA. Used in TLS 1.3, Bitcoin, SSH.</p><div class="stat-row"><div class="stat-box"><span class="stat-val">256</span><span class="stat-lbl">Bits vs 3072 RSA</span></div><div class="stat-box"><span class="stat-val">ECDLP</span><span class="stat-lbl">Hard problem</span></div><div class="stat-box"><span class="stat-val">6×</span><span class="stat-lbl">Smaller keys</span></div></div></div>
  </div>`;eccDraw();
}
function eccDraw(){
  const a=parseInt(document.getElementById('ec-a')?.value??-1);
  const b=parseInt(document.getElementById('ec-b')?.value??1);
  const p=getPrimeVal('ec-p')||17;

  // ── Compute finite-field points ──
  const pts=[];
  for(let x=0;x<p;x++){
    const rhs=((x*x*x+a*x+b)%p+p)%p;
    for(let y=0;y<p;y++){if((y*y)%p===rhs)pts.push([x,y]);}
  }

  // ── LEFT CANVAS: real curve over ℝ ──
  const realCanvas=document.getElementById('ec-real');
  if(realCanvas){
    const rc=realCanvas.getContext('2d');
    const W=realCanvas.width,H=realCanvas.height;
    rc.clearRect(0,0,W,H);
    rc.fillStyle='#0d1117';rc.fillRect(0,0,W,H);

    // coordinate system: x in [-3,3], y in [-5,5]
    const xMin=-3,xMax=3,yMin=-5,yMax=5;
    const toCanvasX=x=>(x-xMin)/(xMax-xMin)*(W-40)+20;
    const toCanvasY=y=>H-20-(y-yMin)/(yMax-yMin)*(H-40);

    // axes
    rc.strokeStyle='rgba(255,255,255,0.2)';rc.lineWidth=1;
    rc.beginPath();rc.moveTo(toCanvasX(0),10);rc.lineTo(toCanvasX(0),H-10);rc.stroke();
    rc.beginPath();rc.moveTo(10,toCanvasY(0));rc.lineTo(W-10,toCanvasY(0));rc.stroke();

    // axis tick labels
    rc.fillStyle='rgba(255,255,255,0.35)';rc.font='8px IBM Plex Mono';rc.textAlign='center';
    [-2,-1,1,2].forEach(v=>{
      rc.fillText(v,toCanvasX(v),toCanvasY(0)+10);
      rc.fillText(v,toCanvasX(0)+12,toCanvasY(v)+3);
    });
    rc.textAlign='left';

    // grid
    rc.strokeStyle='rgba(255,255,255,0.05)';rc.lineWidth=0.5;
    for(let gx=-2;gx<=2;gx++){rc.beginPath();rc.moveTo(toCanvasX(gx),10);rc.lineTo(toCanvasX(gx),H-10);rc.stroke();}
    for(let gy=-4;gy<=4;gy+=2){rc.beginPath();rc.moveTo(10,toCanvasY(gy));rc.lineTo(W-10,toCanvasY(gy));rc.stroke();}

    // draw curve y²=x³+ax+b: trace upper and lower branches
    const disc=4*a*a*a+27*b*b;
    rc.strokeStyle='rgba(90,240,196,0.85)';rc.lineWidth=2;

    // upper branch (y>0)
    let started=false;
    rc.beginPath();
    for(let px=10;px<W-10;px++){
      const xr=xMin+(px-20)/(W-40)*(xMax-xMin);
      const rhs=xr*xr*xr+a*xr+b;
      if(rhs<0){started=false;continue;}
      const yr=Math.sqrt(rhs);
      const cy=toCanvasY(yr);
      if(cy<5||cy>H-5){started=false;continue;}
      started?rc.lineTo(px,cy):rc.moveTo(px,cy);
      started=true;
    }
    rc.stroke();

    // lower branch (y<0)
    started=false;
    rc.beginPath();
    for(let px=10;px<W-10;px++){
      const xr=xMin+(px-20)/(W-40)*(xMax-xMin);
      const rhs=xr*xr*xr+a*xr+b;
      if(rhs<0){started=false;continue;}
      const yr=-Math.sqrt(rhs);
      const cy=toCanvasY(yr);
      if(cy<5||cy>H-5){started=false;continue;}
      started?rc.lineTo(px,cy):rc.moveTo(px,cy);
      started=true;
    }
    rc.stroke();

    // equation label
    rc.fillStyle='rgba(90,240,196,0.7)';rc.font='9px IBM Plex Mono';rc.textAlign='left';
    const sign_a=a>=0?`+${a}`:`${a}`, sign_b=b>=0?`+${b}`:`${b}`;
    rc.fillText(`y²=x³${sign_a}x${sign_b}`,4,12);
    rc.fillStyle='rgba(255,255,255,0.25)';rc.fillText('over ℝ',4,22);

    // discriminant label: 4a³ + 27b² === 0 is singular (cusp if a=b=0, else node); ≠ 0 is smooth
    rc.fillStyle=disc!==0?'rgba(90,240,196,0.5)':'rgba(255,95,126,0.7)';
    rc.fillText(disc!==0?'Δ≠0 (smooth)':(a===0&&b===0?'Δ=0 (cusp)':'Δ=0 (node)'),4,H-5);
  }

  // ── RIGHT CANVAS: finite field F_p ──
  const canvas=document.getElementById('ec-canvas');
  if(!canvas)return;
  const ctx=canvas.getContext('2d');
  const W2=canvas.width,H2=canvas.height;
  ctx.clearRect(0,0,W2,H2);
  ctx.fillStyle='#0d1117';ctx.fillRect(0,0,W2,H2);

  // margins for axis labels
  const ML=28,MB=18,MR=8,MT=18;
  const PW=W2-ML-MR,PH=H2-MT-MB;

  // grid lines + axis tick labels
  ctx.strokeStyle='rgba(90,240,196,0.08)';ctx.lineWidth=0.5;
  ctx.fillStyle='rgba(255,255,255,0.3)';ctx.font='7px IBM Plex Mono';
  const step=p>20?2:1;
  for(let i=0;i<p;i++){
    const px=ML+i/p*PW+PW/(2*p);
    const py=MT+PH-(i/p*PH+PH/(2*p));
    // vertical grid
    ctx.beginPath();ctx.moveTo(px,MT);ctx.lineTo(px,MT+PH);ctx.stroke();
    // horizontal grid
    ctx.beginPath();ctx.moveTo(ML,py);ctx.lineTo(ML+PW,py);ctx.stroke();
    // labels (skip crowded)
    if(i%step===0){
      ctx.textAlign='center';ctx.fillText(i,px,MT+PH+MB-3);
      ctx.textAlign='right';ctx.fillText(i,ML-2,py+3);
    }
  }

  // axis lines
  ctx.strokeStyle='rgba(255,255,255,0.2)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(ML,MT);ctx.lineTo(ML,MT+PH);ctx.stroke();
  ctx.beginPath();ctx.moveTo(ML,MT+PH);ctx.lineTo(ML+PW,MT+PH);ctx.stroke();

  // axis labels
  ctx.fillStyle='rgba(255,255,255,0.4)';ctx.font='8px IBM Plex Mono';
  ctx.textAlign='center';ctx.fillText('x',ML+PW/2,MT+PH+MB-1);
  ctx.save();ctx.translate(9,MT+PH/2);ctx.rotate(-Math.PI/2);ctx.fillText('y',0,0);ctx.restore();

  // plot finite field points
  const DOT=p>30?2.5:p>20?3:4;
  ctx.fillStyle='rgba(90,240,196,1)';ctx.shadowColor='var(--accent)';ctx.shadowBlur=5;
  pts.forEach(([x,y])=>{
    const px=ML+x/p*PW+PW/(2*p);
    const py=MT+PH-y/p*PH-PH/(2*p);
    ctx.beginPath();ctx.arc(px,py,DOT,0,Math.PI*2);ctx.fill();
  });
  ctx.shadowBlur=0;

  // equation + count badge
  ctx.fillStyle='rgba(90,240,196,0.8)';ctx.font='bold 9px IBM Plex Mono';ctx.textAlign='left';
  ctx.fillText(`y²=x³${a>=0?'+':''}${a}x${b>=0?'+':''}${b} (mod ${p})`,ML,12);
  ctx.fillStyle='#0d1117';ctx.fillRect(W2-46,4,42,14);
  ctx.fillStyle=pts.length===0?'rgba(255,95,126,0.9)':'rgba(255,179,71,0.9)';
  ctx.font='bold 9px IBM Plex Mono';ctx.textAlign='right';
  ctx.fillText(`${pts.length} pts`,W2-5,14);

  // highlight P+Q result if possible
  const opEl=document.getElementById('ec-ops');
  let resultPt=null;
  if(pts.length>=2){
    // pick two distinct-x points for demo
    let P=null,Q=null;
    for(let i=0;i<pts.length;i++){
      for(let j=i+1;j<pts.length;j++){
        if(pts[i][0]!==pts[j][0]){P=pts[i];Q=pts[j];break;}
      }
      if(P)break;
    }
    if(P&&Q){
      const [x1,y1]=P,[x2,y2]=Q;
      const lam_num=(y2-y1+p)%p;
      const lam_den=modInverse((x2-x1+p)%p,p);
      const lam=(lam_num*lam_den)%p;
      const x3=((lam*lam-x1-x2)%p+p)%p;
      const y3=((lam*(x1-x3)-y1)%p+p)%p;
      resultPt=[x3,y3];
      if(opEl)opEl.innerHTML=
        `<span style="color:var(--accent2)">P = (${x1},${y1})</span> &nbsp; <span style="color:var(--teal)">Q = (${x2},${y2})</span><br>`+
        `λ = (y₂-y₁)/(x₂-x₁) mod p = (${y2}-${y1})/(${x2}-${x1}) mod ${p} = <b>${lam}</b><br>`+
        `x₃ = λ²-x₁-x₂ mod p = ${lam*lam}-${x1}-${x2} mod ${p} = <span style="color:var(--amber)">${x3}</span><br>`+
        `y₃ = λ(x₁-x₃)-y₁ mod p = ${lam}*(${x1}-${x3})-${y1} mod ${p} = <span style="color:var(--amber)">${y3}</span><br>`+
        `<b>P + Q = <span style="color:var(--amber);font-size:13px;">(${x3}, ${y3})</span></b>`;
      // highlight P, Q, P+Q on canvas
      const drawHighlight=(px2,py2,col,label)=>{
        const cx=ML+px2/p*PW+PW/(2*p);
        const cy=MT+PH-py2/p*PH-PH/(2*p);
        ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,DOT+3,0,Math.PI*2);ctx.stroke();
        ctx.fillStyle=col;ctx.font='bold 9px IBM Plex Mono';ctx.textAlign='left';
        ctx.fillText(label,cx+6,cy-4);
      };
      drawHighlight(x1,y1,'rgba(123,143,255,1)','P');
      drawHighlight(x2,y2,'rgba(56,217,192,1)','Q');
      ctx.fillStyle='rgba(255,179,71,1)';ctx.shadowColor='var(--amber)';ctx.shadowBlur=8;
      const rx=ML+x3/p*PW+PW/(2*p),ry=MT+PH-y3/p*PH-PH/(2*p);
      ctx.beginPath();ctx.arc(rx,ry,DOT+2,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
      ctx.fillStyle='rgba(255,179,71,1)';ctx.font='bold 9px IBM Plex Mono';ctx.textAlign='left';
      ctx.fillText('P+Q',rx+6,ry-4);
    } else if(opEl){
      opEl.innerHTML='<span style="color:var(--text3)">All points share x-coordinate — try different a, b, p values.</span>';
    }
  } else if(opEl){
    opEl.innerHTML=pts.length===0
      ?'<span style="color:var(--red)">No affine points on this curve over F_'+p+'. Try different parameters.</span>'
      :'<span style="color:var(--amber)">Only 1 point — need at least 2 for point addition.</span>';
  }

  // ── Point list below canvases ──
  const listEl=document.getElementById('ec-point-list');
  if(listEl){
    if(pts.length===0){
      listEl.innerHTML='<span style="color:var(--red);">No affine points on y²=x³+'+a+'x+'+b+' over F_'+p+'</span>';
    } else {
      const ptStr=pts.map(([x,y])=>`(${x},${y})`).join('  ');
      listEl.innerHTML=
        '<span style="color:var(--accent);font-weight:700;"># Points: '+pts.length+
        '</span>  <span style="color:var(--text3);font-size:10px;">(+point at infinity = '+
        (pts.length+1)+' total group elements)</span><br>'+
        '<span style="color:var(--text2);">'+ptStr+'</span>';
    }
  }
}

