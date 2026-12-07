// Only collect analytics on the production HTTPS website.
(function () {
  if (location.protocol !== 'https:' || !['rnv-tech.com', 'www.rnv-tech.com'].includes(location.hostname)) return;
  const script = document.createElement('script');
  script.type = 'module';
  script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  script.setAttribute('data-cf-beacon', JSON.stringify({token:'a533929b5371492bbb993cb2571a2a96'}));
  document.head.appendChild(script);
})();
