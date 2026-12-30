// Register each visible slot once, outside the game and its replay loop.
if (window.location.hostname === 'guess.stu345.com') {
  const slots = document.querySelectorAll('.school-ad');
  for (const slot of slots) slot.hidden = false;

  // CSS hides fixed-size banners that don't fit the viewport.
  const visible = Array.from(slots).filter(slot => slot.offsetWidth > 0);
  for (const slot of slots) slot.hidden = !visible.includes(slot);
  if (visible.length) {
    const queue = window.admaxads = window.admaxads || [];
    for (const slot of visible) {
      const id = slot.querySelector('.admax-ads').dataset.admaxId;
      queue.push({ admax_id: id, type: 'banner' });
    }
    const admax = document.createElement('script');
    admax.async = true;
    admax.charset = 'utf-8';
    admax.src = 'https://adm.shinobi.jp/st/t.js';
    admax.onerror = () => {
      for (const slot of slots) slot.hidden = true;
    };
    document.head.appendChild(admax);
  }
}
