import {useEffect} from 'react';
import {BRAND_ASSETS} from '../data/academyData';
import {PRODUCTION_SITE_ORIGIN} from './site';

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  breadcrumbs?: BreadcrumbItem[];
  ogImage?: string;
}

export function usePageMetadata({
  title,
  description,
  path,
  breadcrumbs = [{name: 'Home', path: '/'}],
  ogImage = BRAND_ASSETS.heroFinanceStudents,
}: PageMetadataOptions) {
  const breadcrumbsKey = JSON.stringify(breadcrumbs);

  useEffect(() => {
    document.title = title;

    const setMetaTag = (selector: string, attrName: string, attrValue: string, content: string) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const normalizedPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`;
    const canonicalUrl = `${PRODUCTION_SITE_ORIGIN}${normalizedPath}`;
    const resolvedImage = ogImage.startsWith('http') ? ogImage : `${PRODUCTION_SITE_ORIGIN}${ogImage}`;
    const parsedBreadcrumbs: BreadcrumbItem[] = JSON.parse(breadcrumbsKey);

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[name="robots"]', 'name', 'robots', 'index, follow');
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', resolvedImage);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedImage);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const breadcrumbLd = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: parsedBreadcrumbs.map((crumb, index) => {
        const normalizedCrumbPath =
          crumb.path === '/' ? '/' : `/${crumb.path.replace(/^\/+|\/+$/g, '')}`;
        return {
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${PRODUCTION_SITE_ORIGIN}${normalizedCrumbPath}`,
        };
      }),
    };

    let ldScript = document.getElementById('breadcrumb-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'breadcrumb-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(breadcrumbLd);
  }, [title, description, path, breadcrumbsKey, ogImage]);
}
