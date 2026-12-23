import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {validateMobileNumber} from './src/utils/phoneValidation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_COURSES = [
  'ACCA Tuition – Online & Offline',
  'Xero',
  'QuickBooks',
  'Dext',
  'Hubdoc',
  'Clear Books',
  'Power BI',
  'FreeAgent',
  'IRIS',
  'UK Accounting & Bookkeeping Services',
  'General Enquiry',
];

const validatePhone = validateMobileNumber;

function validateContactPayload(body: Record<string, unknown>): Record<string, string> {
  const fieldErrors: Record<string, string> = {};

  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  if (!fullName) {
    fieldErrors.fullName = 'Full name is required.';
  } else if (fullName.length < 2 || fullName.length > 100) {
    fieldErrors.fullName = 'Full name must be between 2 and 100 characters.';
  } else if (!/^[a-zA-Z\s.'-]+$/.test(fullName)) {
    fieldErrors.fullName = 'Please enter a valid full name using letters only.';
  }

  const email = typeof body.email === 'string' ? body.email.trim() : '';
  if (!email) {
    fieldErrors.email = 'Email address is required.';
  } else if (
    email.length > 160 ||
    !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)
  ) {
    fieldErrors.email = 'Please enter a valid email address.';
  }

  const phone = typeof body.phone === 'string' ? body.phone : '';
  const phoneError = validatePhone(phone);
  if (phoneError) {
    fieldErrors.phone = phoneError;
  }

  const interestedCourse =
    typeof body.interestedCourse === 'string' ? body.interestedCourse.trim() : '';
  if (!interestedCourse) {
    fieldErrors.interestedCourse = 'Please select a course or service.';
  } else if (!ALLOWED_COURSES.includes(interestedCourse)) {
    fieldErrors.interestedCourse = 'Please select a valid option from the list.';
  }

  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message) {
    fieldErrors.message = 'Message is required.';
  } else if (message.length < 10) {
    fieldErrors.message = 'Please enter at least 10 characters in your message.';
  } else if (message.length > 2000) {
    fieldErrors.message = 'Message must be 2000 characters or fewer.';
  }

  return fieldErrors;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({limit: '64kb'}));

  app.post('/api/contact', (req, res) => {
    const body = (req.body ?? {}) as Record<string, unknown>;

    if (typeof body.botField === 'string' && body.botField.trim().length > 0) {
      res.status(200).json({
        ok: true,
        message:
          'Thank you for your enquiry. Our team endeavours to answer all enquiries within 24 hours on business days.',
      });
      return;
    }

    const fieldErrors = validateContactPayload(body);
    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    res.status(200).json({
      ok: true,
      message:
        'Thank you for your enquiry. Our team endeavours to answer all enquiries within 24 hours on business days.',
    });
  });

  const legacyRouteRedirects: Array<[string[], string]> = [
    [['/about', '/about/'], '/about-us'],
    [['/courses', '/courses/'], '/courses-and-training'],
    [['/uk-accounting', '/uk-accounting/'], '/uk-accounting-and-bookkeeping'],
    [['/contact', '/contact/'], '/contact-us'],
  ];

  for (const [paths, destination] of legacyRouteRedirects) {
    app.get(paths, (req, res) => {
      const queryIndex = req.originalUrl.indexOf('?');
      const query = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : '';
      res.redirect(301, `${destination}${query}`);
    });
  }

  app.get('/sitemap.xml', (req, res) => {
    const rawProto = (req.get('x-forwarded-proto') || req.protocol || 'https').split(',')[0].trim();
    const proto = rawProto === 'http' ? 'http' : 'https';
    const rawHost = (req.get('x-forwarded-host') || req.get('host') || 'eliteacademy.biz')
      .split(',')[0]
      .trim();
    const safeHost = /^[a-zA-Z0-9.:-]+$/.test(rawHost) ? rawHost : 'eliteacademy.biz';
    const envSiteUrl = process.env.SITE_URL?.trim();
    const baseUrl = (envSiteUrl && /^https?:\/\/[a-zA-Z0-9.:-]+$/.test(envSiteUrl.replace(/\/+$/, ''))
      ? envSiteUrl
      : `${proto}://${safeHost}`
    ).replace(/\/+$/, '');

    const routes = [
      '/',
      '/about-us',
      '/courses-and-training',
      '/uk-accounting-and-bookkeeping',
      '/contact-us',
    ];
    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...routes.map((route) => `  <url>\n    <loc>${baseUrl}${route}</loc>\n  </url>`),
      '</urlset>',
    ].join('\n');

    res.type('application/xml').send(xml);
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    const cleanRoutes = new Set([
      '/about-us',
      '/courses-and-training',
      '/uk-accounting-and-bookkeeping',
      '/contact-us',
    ]);

    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        return next();
      }
      const normalized = req.path === '/' ? '/' : req.path.replace(/\/+$/, '');
      if (cleanRoutes.has(normalized)) {
        const routeFile = path.join(distDir, normalized.slice(1), 'index.html');
        if (fs.existsSync(routeFile)) {
          return res.sendFile(routeFile);
        }
      }
      return next();
    });

    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Not Found');
      }
    });
  } else {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
