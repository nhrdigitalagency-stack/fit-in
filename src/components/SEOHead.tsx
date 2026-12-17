import React, { useEffect } from 'react';
import { Lang, SITE_ORIGIN, CLUB_IMAGE_URL } from '../routes';

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface FAQItem {
  q: string;
  a: string;
}

interface SEOHeadProps {
  title: string;
  description: string;
  keywords: string;
  path: string;
  lang: Lang;
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FAQItem[];
}

function upsertMeta(selector: string, attrName: string, attrValue: string, content: string) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  keywords,
  path,
  lang,
  breadcrumbs,
  faqs,
}) => {
  useEffect(() => {
    const canonicalUrl = `${SITE_ORIGIN}${path === '/' ? '/' : path}`;
    const fullImageUrl = `${SITE_ORIGIN}${CLUB_IMAGE_URL}`;

    document.documentElement.lang = lang;
    document.title = title;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[name="keywords"]', 'name', 'keywords', keywords);

    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', lang === 'fr' ? 'fr_CM' : 'en_US');
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', fullImageUrl);

    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', fullImageUrl);

    let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // Route-specific JSON-LD structured data
    const routeScriptId = 'ld-json-route';
    let scriptEl = document.getElementById(routeScriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = routeScriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        inLanguage: lang === 'fr' ? 'fr-CM' : 'en-US',
        isPartOf: {
          '@id': `${SITE_ORIGIN}/#organization`,
        },
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.name,
          item: `${SITE_ORIGIN}${crumb.path}`,
        })),
      });
    }

    if (faqs && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      });
    }

    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, keywords, path, lang, breadcrumbs, faqs]);

  return null;
};
