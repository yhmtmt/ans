// Only the default English entry point selects a language automatically.
// Explicit URLs and the language links always take precedence; no cookies needed.
(() => {
  const url = new URL(window.location.href);
  const explicit = url.searchParams.get('lang');
  const preferred = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
  const japanese = explicit === 'ja' || (explicit !== 'en' && /^ja(?:-|$)/i.test(preferred));
  if (japanese) {
    const target = new URL('ja.html', url);
    target.search = url.search;
    target.hash = url.hash;
    window.location.replace(target.href);
  }
})();
