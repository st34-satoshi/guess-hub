// One slot outside the game, shared across questions and replays.
if (window.location.hostname === 'guess.stu345.com') {
  const slot = document.querySelector('.school-ad');
  const client = slot.querySelector('ins').dataset.adClient;
  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + client;
  script.onload = () => {
    slot.hidden = false;
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  };
  document.head.appendChild(script);
}
