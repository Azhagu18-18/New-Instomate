import { useEffect } from 'react';

export default function SeoHead({ title, description, canonicalPath = '/', jsonLd = null, ogImage = '/assets/brand/insomate-logo-dark.jpg' }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | INSOMATE` : 'INSOMATE — Internationally Sourced Laptops & Digital Academy';
    document.title = fullTitle;

    const setMeta = (attr, key, val) => {
      if (!val) return;
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', val);
    };

    setMeta('name', 'description', description);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', ogImage);

    const canonicalUrl = `${window.location.origin}${canonicalPath}`;
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);

    const existingScript = document.getElementById('insomate-dynamic-jsonld');
    if (existingScript) existingScript.remove();
    if (jsonLd) {
      const script = document.createElement('script');
      script.id = 'insomate-dynamic-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, canonicalPath, jsonLd, ogImage]);

  return null;
}
