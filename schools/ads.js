// Keep both slots outside the game so answers and replays never refresh them.
if (window.location.hostname === 'guess.stu345.com') {
  const bottomSlot = document.querySelector('.school-ad-bottom');
  const client = bottomSlot.querySelector('ins').dataset.adClient;
  const adsense = document.createElement('script');
  adsense.async = true;
  adsense.crossOrigin = 'anonymous';
  adsense.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + client;
  adsense.onerror = () => { bottomSlot.hidden = true; };
  bottomSlot.hidden = false;
  (window.adsbygoogle = window.adsbygoogle || []).push({});
  document.head.appendChild(adsense);

  if (window.matchMedia('(min-width: 320px)').matches) {
    const topSlot = document.querySelector('.school-ad-top');
    const id = topSlot.querySelector('.admax-ads').dataset.admaxId;
    const admax = document.createElement('script');
    admax.async = true;
    admax.charset = 'utf-8';
    admax.src = 'https://adm.shinobi.jp/st/t.js';
    admax.onerror = () => { topSlot.hidden = true; };
    topSlot.hidden = false;
    (window.admaxads = window.admaxads || []).push({ admax_id: id, type: 'banner' });
    document.head.appendChild(admax);
  }
}
