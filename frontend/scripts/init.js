/* =========================================================
   INITIALIZATION — run on page load
   ========================================================= */
(function init() {
  // Render initial simulator panel
  selAlgo('caesar');
  // Validate prime inputs on load
  ['rsa-p','rsa-q','dh-p','eg-p','ec-p','dsa-p','dsa-q','schn-p','dl-p','ecdlp-p','kmitm-p'].forEach(id => {
    const el = document.getElementById(id);
    if (el) validatePrime(id);
  });
  if (typeof refreshTrackerUI === 'function') refreshTrackerUI();
})();
