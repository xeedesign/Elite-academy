import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {PRODUCTION_SITE_ORIGIN} from './src/utils/site.ts';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            const copyAssets = (sourceDir: string, destinationDir: string): void => {
              fs.mkdirSync(destinationDir, {recursive: true});
              for (const entry of fs.readdirSync(sourceDir, {withFileTypes: true})) {
                const sourcePath = path.join(sourceDir, entry.name);
                const destinationPath = path.join(destinationDir, entry.name);
                if (entry.isDirectory()) {
                  copyAssets(sourcePath, destinationPath);
                } else if (entry.isFile()) {
                  fs.copyFileSync(sourcePath, destinationPath);
                }
              }
            };
            copyAssets(srcAssets, distAssets);
          }
        },
      },
      // Generates route-specific static HTML files so direct loads, refreshes,
      // and link previews work across any static or server host without hash URLs.
      {
        name: 'generate-static-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const indexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexPath)) {
            return;
          }
          const baseHtml = fs.readFileSync(indexPath, 'utf-8');

          const escapeAttr = (value: string) =>
            value
              .replace(/&/g, '&amp;')
              .replace(/"/g, '&quot;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;');

          const escapeText = (value: string) =>
            value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

          const setMeta = (html: string, attr: 'name' | 'property', key: string, content: string) => {
            const pattern = new RegExp(
              `(<meta\\s+${attr}="${key}"\\s+content=")[^"]*("\\s*\\/?>)`,
              'i',
            );
            const escaped = escapeAttr(content);
            if (pattern.test(html)) {
              return html.replace(pattern, `$1${escaped}$2`);
            }
            return html.replace('</head>', `    <meta ${attr}="${key}" content="${escaped}" />\n  </head>`);
          };

          const setCanonical = (html: string, canonicalUrl: string) =>
            html.replace(
              /(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/i,
              `$1${escapeAttr(canonicalUrl)}$2`,
            );

          const staticRoutes = [
            {
              path: '/about-us',
              title: 'About Us | Elite Academy – Nurturing Aspirants',
              description:
                'Founded in 2020, Elite Academy bridges the gap between academic qualifications and practical expertise in global accounting for ACCA students, finance professionals, entrepreneurs, and bookkeeping enthusiasts across India, UK and the Gulf.',
              ogImage: '/src/assets/images/about_mentoring_color_1797498828754.webp',
            },
            {
              path: '/courses',
              title: 'Courses | Elite Academy – ACCA Tuition & Software Training',
              description:
                'Explore ACCA Tuition – Online & Offline and Software Training in Xero, QuickBooks, Dext, Hubdoc, Clear Books, Power BI, Free\u00A0Agent and Iris at Elite Academy.',
              ogImage: '/src/assets/images/courses_software_color_1797498829888.webp',
            },
            {
              path: '/uk-accounting',
              title: 'UK Accounting & Bookkeeping Services | Elite Academy',
              description:
                'We provide end-to-end accounting support to clients across the UK including VAT Returns, Self-Assessment Tax Returns, Year-End Accounts & Corporation Tax, Tax Planning, Payroll, and Business Advisory.',
              ogImage: '/src/assets/images/uk_accounting_advisory_1796885828382.webp',
            },
            {
              path: '/contact-us',
              title: 'Contact Us | Elite Academy – Mumbai, India, UK & Gulf',
              description:
                'Contact Elite Academy in Mumbai, Maharashtra. Reach us by email, phone, WhatsApp, or submit an enquiry for ACCA tuition and accounting software courses.',
              ogImage: '/src/assets/images/contact_mumbai_studio_1796885829137.webp',
            },
          ];

          for (const route of staticRoutes) {
            const canonicalUrl = `${PRODUCTION_SITE_ORIGIN}${route.path}`;
            let routeHtml = baseHtml.replace(
              /<title>[\s\S]*?<\/title>/i,
              `<title>${escapeText(route.title)}</title>`,
            );
            routeHtml = setMeta(routeHtml, 'name', 'description', route.description);
            routeHtml = setMeta(routeHtml, 'property', 'og:title', route.title);
            routeHtml = setMeta(routeHtml, 'property', 'og:description', route.description);
            routeHtml = setMeta(routeHtml, 'property', 'og:url', canonicalUrl);
            routeHtml = setMeta(routeHtml, 'property', 'og:image', route.ogImage);
            routeHtml = setMeta(routeHtml, 'name', 'twitter:title', route.title);
            routeHtml = setMeta(routeHtml, 'name', 'twitter:description', route.description);
            routeHtml = setMeta(routeHtml, 'name', 'twitter:image', route.ogImage);
            routeHtml = setCanonical(routeHtml, canonicalUrl);

            const routeDir = path.join(distDir, route.path.replace(/^\/+/, ''));
            fs.mkdirSync(routeDir, {recursive: true});
            fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8');
            const cleanRouteFile = path.join(
              distDir,
              `${route.path.replace(/^\/+/, '')}.html`,
            );
            fs.writeFileSync(cleanRouteFile, routeHtml, 'utf-8');
          }

          // Static redirect stubs for legacy paths on hosts without rewrite rules
          const legacyRedirects = [
            {from: '/about', to: '/about-us'},
            {from: '/courses-and-training', to: '/courses'},
            {from: '/uk-accounting-and-bookkeeping', to: '/uk-accounting'},
            {from: '/contact', to: '/contact-us'},
          ];

          for (const item of legacyRedirects) {
            const targetDir = path.join(distDir, item.from.replace(/^\/+/, ''));
            fs.mkdirSync(targetDir, {recursive: true});
            const redirectHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="robots" content="noindex, follow" />
    <meta http-equiv="refresh" content="0; url=${item.to}" />
    <link rel="canonical" href="${PRODUCTION_SITE_ORIGIN}${item.to}" />
    <title>Redirecting…</title>
    <script>window.location.replace(${JSON.stringify(item.to)});</script>
  </head>
  <body>
    <p>Redirecting to <a href="${item.to}">${item.to}</a>…</p>
  </body>
</html>
`;
            fs.writeFileSync(path.join(targetDir, 'index.html'), redirectHtml, 'utf-8');
          }

          // SPA fallback for hosts that serve 404.html on deep routes
          fs.copyFileSync(indexPath, path.join(distDir, '404.html'));

          // Static sitemap.xml fallback for pure static hosting deployments
          const allRoutes = ['/', ...staticRoutes.map((r) => r.path)];
          const sitemapXml = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...allRoutes.map((r) => `  <url>\n    <loc>${PRODUCTION_SITE_ORIGIN}${r}</loc>\n  </url>`),
            '</urlset>',
          ].join('\n');
          fs.writeFileSync(path.join(distDir, 'sitemap.xml'), `${sitemapXml}\n`, 'utf-8');
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
