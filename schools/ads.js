// Keep both slots outside the game so answers and replays never refresh them.
if (window.location.hostname === 'guess.stu345.com') {
  const topSlot = document.querySelector('.school-ad-top');
  const bottomSlot = document.querySelector('.school-ad-bottom');
  const client = bottomSlot.querySelector('ins').dataset.adClient;
  const slots = [bottomSlot];
  if (window.matchMedia('(min-width: 320px)').matches) {
    slots.unshift(topSlot);
  } else {
    // AdSense fills the first available ins, so don't leave a hidden one ahead of it.
    topSlot.remove();
  }

  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + client;
  script.onerror = () => slots.forEach(slot => slot.hidden = true);
  for (const slot of slots) {
    slot.hidden = false;
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  }
  document.head.appendChild(script);
}
