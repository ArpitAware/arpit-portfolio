import { useEffect } from 'react';

const SITE = 'https://arpit-portfolio-red.vercel.app';

const setMeta = (selector, attr, value, created) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(selectorToAttrs(selector)).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
    created.push(el);
  }
  const previous = el.getAttribute(attr);
  el.setAttribute(attr, value);
  return { el, previous, attr };
};

const selectorToAttrs = (selector) => {
  const name = selector.match(/name="([^"]+)"/);
  if (name) return { name: name[1] };
  const prop = selector.match(/property="([^"]+)"/);
  if (prop) return { property: prop[1] };
  return {};
};

/**
 * Every route should describe itself: a unique title, description and
 * canonical URL is what lets a single case study be shared and indexed on its
 * own. The previous values are restored on unmount so leaving the page puts
 * the document back the way it was.
 */
export default function usePageMeta({ title, description, path }) {
  useEffect(() => {
    const previousTitle = document.title;
    if (title) document.title = title;

    const created = [];
    const applied = [];

    if (description) {
      applied.push(setMeta('meta[name="description"]', 'content', description, created));
      applied.push(setMeta('meta[property="og:description"]', 'content', description, created));
    }
    if (title) {
      applied.push(setMeta('meta[property="og:title"]', 'content', title, created));
    }

    const url = `${SITE}${path}`;
    applied.push(setMeta('meta[property="og:url"]', 'content', url, created));

    const canonical = document.head.querySelector('link[rel="canonical"]');
    const previousCanonical = canonical?.getAttribute('href') ?? null;
    if (canonical) canonical.setAttribute('href', url);

    return () => {
      document.title = previousTitle;
      if (canonical && previousCanonical != null) {
        canonical.setAttribute('href', previousCanonical);
      }
      applied.forEach(({ el, previous, attr }) => {
        if (previous == null) {
          if (created.includes(el)) el.remove();
          else el.removeAttribute(attr);
        } else {
          el.setAttribute(attr, previous);
        }
      });
    };
  }, [title, description, path]);
}
