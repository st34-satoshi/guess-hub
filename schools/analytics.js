// Count production visits only; answers and school names stay in the browser.
if (window.location.hostname === 'guess.stu345.com') {
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-LZJ43FDKSF';
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', 'G-LZJ43FDKSF');
}
