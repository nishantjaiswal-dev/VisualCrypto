/* =========================================================
   PAGE ROUTING
   ========================================================= */
const pageBuilders={
  modes:{fn:()=>{buildModes();modesBuilt=true;},built:false},
  attacks:{fn:()=>{buildAttacks();attacksBuilt=true;},built:false},
  auth:{fn:()=>{buildAuth();authBuilt=true;},built:false},
  quantum:{fn:()=>{buildQuantum();qBuilt=true;},built:false},
  pki:{fn:()=>{buildPKI();pkiBuilt=true;},built:false},
  foundations:{fn:()=>{buildFoundations();foundBuilt=true;},built:false},
  keymgmt:{fn:()=>{buildKeyMgmt();kmBuilt=true;},built:false},
  bitops:{fn:()=>{buildBitOps();bitBuilt=true;},built:false},
  asymadv:{fn:()=>{buildAsymAdv();asymBuilt=true;},built:false},
  hashadv:{fn:()=>{buildHashAdv();hashAdvBuilt=true;},built:false},
  frontiers:{fn:()=>{buildFrontiers();frontiersBuilt=true;},built:false},
};
let modesBuilt=false,attacksBuilt=false,authBuilt=false,qBuilt=false,pkiBuilt=false;
let foundBuilt=false,kmBuilt=false,bitBuilt=false,asymBuilt=false,hashAdvBuilt=false,frontiersBuilt=false;

function showPage(id,btn){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t=>t.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  if(btn)btn.classList.add('active');
  else document.querySelectorAll('.nav-tab').forEach(t=>{if(t.getAttribute('onclick')&&t.getAttribute('onclick').includes("'"+id+"'"))t.classList.add('active');});
  if(pageBuilders[id]&&!pageBuilders[id].built){pageBuilders[id].fn();pageBuilders[id].built=true;}
  if(typeof trackState!=='undefined'){trackState.currentPage=id;}
  if(typeof markExplored==='function'){markExplored('page',id);}
}
function goPage(id){showPage(id,null);}
function goSim(algo){showPage('sim',document.querySelectorAll('.nav-tab')[1]);selAlgo(algo);}

/* =========================================================
   ALGORITHM PANELS
   ========================================================= */
function selAlgo(name){
  document.querySelectorAll('.algo-item').forEach(i=>i.classList.remove('active'));
  const el=document.getElementById('a-'+name);if(el)el.classList.add('active');
  if(typeof trackState!=='undefined'){trackState.currentAlgo=name;}
  renderPanel(name);
  if(typeof markExplored==='function'){markExplored('sim',name);}
  if(typeof toggleSimSidebar==='function'){toggleSimSidebar(true);}
}
function renderPanel(name){
  const c=document.getElementById('all-panels');
  const builders={caesar:buildCaesar,vigenere:buildVigenere,playfair:buildPlayfair,hill:buildHill,railfence:buildRailFence,affine:buildAffine,columnar:buildColumnar,otp:buildOTP,aes:buildAES,des:buildDES,chacha:buildChaCha,feistel:buildFeistel,xor:buildXOR,rsa:buildRSA,elgamal:buildElGamal,rabin:buildRabin,ecc:buildECC,dh:buildDH,hash:buildHash,hmac:buildHMAC};
  c.innerHTML='';if(builders[name])builders[name](c);
}
