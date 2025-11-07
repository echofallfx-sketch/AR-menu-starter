// Lens/Instagram/etc. fallback helper
(function setupFallback(){
  const btn = document.getElementById('openBtn');
  if (btn) btn.addEventListener('click', (e)=>{
    e.preventDefault();
    const url = window.location.href.replace(/^http:/, 'https:');
    const w = window.open(url, '_blank');
    if (!w) window.location.href = url;
  });
  // Quick camera probe
  (async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      stream.getTracks().forEach(t => t.stop());
      // ok
    } catch(e) {
      const fb = document.getElementById('fallback');
      if (fb) fb.style.display = 'block';
    }
  })();
})();

// Build the floating menu from JSON
async function loadMenu(){
  let data;
  try{
    const res = await fetch('./public/menu.json', { cache: 'no-store' });
    data = await res.json();
  }catch(e){
    console.error('Menu JSON failed to load:', e);
    data = { name: 'Cafe', categories: [] };
  }

  const menuTitle = document.querySelector('#menuTitle');
  if (menuTitle) {
    menuTitle.setAttribute('text', 'value', `${data.name} — Menu`);
  }

  const menuList = document.querySelector('#menuList');
  while (menuList && menuList.firstChild) menuList.removeChild(menuList.firstChild);

  let y = 0;
  (data.categories || []).forEach(cat => {
    const catEl = document.createElement('a-entity');
    catEl.setAttribute('text', { value: cat.title, width: 2, color: '#06D6A0', align: 'left' });
    catEl.setAttribute('position', `0 ${y} 0`);
    menuList.appendChild(catEl);
    y -= 0.08;

    (cat.items || []).forEach(item => {
      const line = `${item.name} — ₹${item.price}`;
      const itemEl = document.createElement('a-entity');
      itemEl.setAttribute('text', { value: line, width: 2, color: '#FFFFFF', align: 'left' });
      itemEl.setAttribute('position', `0 ${y} 0`);
      menuList.appendChild(itemEl);
      y -= 0.06;
    });

    y -= 0.06;
  });
}

window.addEventListener('load', loadMenu);
