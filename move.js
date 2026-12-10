// Anciennes données de Mon Carnet (gardées dans ce navigateur) : on permet de les copier vers la nouvelle adresse.
const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const main = get('carnet-main-v1'), fiches = get('carnet-fiches-v1');
if (main && !main.demo && window.top === window.self) {
  document.getElementById('keep').hidden = false;
  document.getElementById('copy').onclick = async e => {
    const t = JSON.stringify({ main, fiches: fiches || [] });
    try { await navigator.clipboard.writeText(t); e.target.textContent = 'Copié !'; }
    catch (err) { const a = document.getElementById('txt'); a.hidden = false; a.value = t; a.select(); e.target.textContent = 'Copie le texte ci-dessous (Ctrl+C)'; }
  };
}
