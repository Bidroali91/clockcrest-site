// Applies the saved theme before first paint (external file keeps CSP strict).
try {
  var t = JSON.parse(localStorage.getItem('cc:theme') || '"system"');
  if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
} catch (e) { /* storage blocked: follow system */ }
