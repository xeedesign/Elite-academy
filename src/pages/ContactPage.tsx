import {useEffect, useRef, useState, type FormEvent} from 'react';
import emailjs from '@emailjs/browser';
import {useLocation, useNavigate} from 'react-router-dom';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  COURSE_OFFERINGS,
  IMAGE_DIMENSIONS,
  SITE_CONFIG,
} from '../data/academyData';
import {usePageMetadata} from '../utils/seo';
import {useGsapPageAnimations} from '../utils/animations';
import {InternalBanner} from '../components/InternalBanner';
import {FacebookIcon, InstagramIcon, WhatsAppIcon} from '../components/Icons';
import {MagneticAnchor, MagneticButton} from '../components/Magnetic';
import {validateMobileNumber} from '../utils/phoneValidation';

type FormFieldName = 'fullName' | 'email' | 'phone' | 'interestedCourse' | 'message';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  interestedCourse: string;
  message: string;
}

const COURSE_OPTIONS = [
  ...COURSE_OFFERINGS.map((c) => c.title),
  'UK Accounting & Bookkeeping Services',
  'General Enquiry',
];

const validatePhone = validateMobileNumber;

function validateField(
  name: FormFieldName,
  value: string,
  allowedCourses: string[],
): string | undefined {
  const trimmed = value.trim();
  switch (name) {
    case 'fullName':
      if (!trimmed) return 'Full name is required.';
      if (trimmed.length < 2 || trimmed.length > 100) {
        return 'Full name must be between 2 and 100 characters.';
      }
      if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) {
        return 'Please enter a valid full name using letters only.';
      }
      return undefined;
    case 'email':
      if (!trimmed) return 'Email address is required.';
      if (
        trimmed.length > 160 ||
        !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmed)
      ) {
        return 'Please enter a valid email address.';
      }
      return undefined;
    case 'phone':
      return validatePhone(value);
    case 'interestedCourse':
      if (!trimmed) return 'Please select a course or service.';
      if (allowedCourses.length > 0 && !allowedCourses.includes(trimmed)) {
        return 'Please select a valid option from the list.';
      }
      return undefined;
    case 'message':
      if (!trimmed) return 'Message is required.';
      if (trimmed.length < 10) return 'Please enter at least 10 characters in your message.';
      if (trimmed.length > 2000) return 'Message must be 2000 characters or fewer.';
      return undefined;
  }
}

function validateAllFields(
  values: Pick<FormState, FormFieldName>,
  allowedCourses: string[],
): Partial<Record<FormFieldName, string>> {
  const errors: Partial<Record<FormFieldName, string>> = {};
  (Object.keys(values) as FormFieldName[]).forEach((key) => {
    const error = validateField(key, values[key], allowedCourses);
    if (error) errors[key] = error;
  });
  return errors;
}

function getSafeEmailJsDiagnostic(error: unknown, credentials: string[]) {
  const responseError = error as {status?: unknown; text?: unknown};
  const status = Number(responseError?.status);
  let message =
    typeof responseError?.text === 'string'
      ? responseError.text
      : error instanceof Error
        ? error.message
        : 'Unknown EmailJS error';

  credentials.filter(Boolean).forEach((credential) => {
    message = message.split(credential).join('[redacted]');
  });
  message = message
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[redacted email]')
    .replace(/\+?\d[\d\s().-]{5,}\d/g, '[redacted phone]');

  return {
    status: Number.isFinite(status) && status > 0 ? status : null,
    message: message.slice(0, 240),
  };
}

export function ContactPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const submitInFlightRef = useRef(false);
  const location = useLocation();
  const navigate = useNavigate();

  usePageMetadata({
    title: 'Contact Us | Elite Academy – Mumbai, India, UK & Gulf',
    description:
      'Contact Elite Academy in Mumbai, Maharashtra. Reach us by email, phone, WhatsApp, or submit an enquiry for ACCA tuition and accounting software courses.',
    path: '/contact-us',
    breadcrumbs: [
      {name: 'Home', path: '/'},
      {name: 'Contact Us', path: '/contact-us'},
    ],
    ogImage: BRAND_ASSETS.contactMumbaiStudio,
  });

  useGsapPageAnimations(pageRef);

  const routeState = location.state as {course?: unknown} | null;
  const courseParam =
    (typeof routeState?.course === 'string' ? routeState.course : '') ||
    new URLSearchParams(location.search).get('course') ||
    '';
  const initialCourse =
    COURSE_OPTIONS.find((opt) => opt.toLowerCase() === courseParam.toLowerCase()) || '';

  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    interestedCourse: initialCourse,
    message: '',
  });
  const [touched, setTouched] = useState<Partial<Record<FormFieldName, boolean>>>({});
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FormFieldName, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    const matched = COURSE_OPTIONS.find((opt) => opt.toLowerCase() === courseParam.toLowerCase());
    if (matched) {
      setFormData((prev) => ({...prev, interestedCourse: matched}));
      setFieldErrors((prev) => ({...prev, interestedCourse: undefined}));
    }

    if (location.search || location.hash) {
      navigate('/contact-us', {
        replace: true,
        state: matched ? {course: matched} : null,
      });
    }
  }, [courseParam, location.hash, location.search, navigate]);

  const handleFieldChange = (field: FormFieldName, rawValue: string) => {
    setFormData((prev) => ({...prev, [field]: rawValue}));
    if (touched[field]) {
      const err = validateField(field, rawValue, COURSE_OPTIONS);
      setFieldErrors((prev) => ({...prev, [field]: err}));
    }
  };

  const handleFieldBlur = (field: FormFieldName) => {
    setTouched((prev) => ({...prev, [field]: true}));
    const err = validateField(field, formData[field], COURSE_OPTIONS);
    setFieldErrors((prev) => ({...prev, [field]: err}));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitInFlightRef.current) return;

    setSubmitStatus(null);
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      interestedCourse: true,
      message: true,
    });

    const errors = validateAllFields(
      {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        interestedCourse: formData.interestedCourse,
        message: formData.message,
      },
      COURSE_OPTIONS,
    );
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    submitInFlightRef.current = true;
    setSubmitting(true);
    try {
      const {
        VITE_EMAILJS_SERVICE_ID: rawServiceId,
        VITE_EMAILJS_TEMPLATE_ID: rawTemplateId,
        VITE_EMAILJS_PUBLIC_KEY: rawPublicKey,
      } = import.meta.env;
      const VITE_EMAILJS_SERVICE_ID = rawServiceId?.trim();
      const VITE_EMAILJS_TEMPLATE_ID = rawTemplateId?.trim();
      const VITE_EMAILJS_PUBLIC_KEY = rawPublicKey?.trim();
      if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
        throw new Error('EmailJS environment variables are not configured.');
      }

      const response = await emailjs.send(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          course: formData.interestedCourse.trim(),
          message: formData.message.trim(),
        },
        {publicKey: VITE_EMAILJS_PUBLIC_KEY},
      );
      if (import.meta.env.DEV) {
        console.info('[Enquiry form] EmailJS accepted submission', {status: response.status});
      }
      setSubmitStatus({
        type: 'success',
        text: 'Thank you for your enquiry. Our team will get back to you shortly.',
      });
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        interestedCourse: initialCourse,
        message: '',
      });
      setTouched({});
      setFieldErrors({});
    } catch (error) {
      if (import.meta.env.DEV) {
        const credentials = [
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        ];
        console.error(
          '[Enquiry form] EmailJS submission failed',
          getSafeEmailJsDiagnostic(error, credentials),
        );
      }
      setSubmitStatus({
        type: 'error',
        text: 'Unable to submit your enquiry. Please try again later.',
      });
    } finally {
      submitInFlightRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <div ref={pageRef} className="w-full">
      <InternalBanner
        kicker={`${SITE_CONFIG.address} · ${SITE_CONFIG.businessHours}`}
        headingWords={['Contact', 'Us']}
        description={SITE_CONFIG.responsePromise}
        imageSrc={BRAND_ASSETS.contactMumbaiStudio}
        imageAlt="Elite Academy advisory office and student reception space in Mumbai, Maharashtra"
        imageWidth={IMAGE_DIMENSIONS.contactLandscape.width}
        imageHeight={IMAGE_DIMENSIONS.contactLandscape.height}
      />

      <section className="bg-brand-surface text-brand-dark-navy py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Direct Channels */}
            <div className="lg:col-span-5 space-y-6" data-anim="reveal">
              <div className="bg-brand-dark-navy text-brand-white rounded-xl p-8 sm:p-10 space-y-8 border border-brand-steel/25 shadow-md">
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-teal mb-2">
                    Direct Channels
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-white">
                    Reach Elite Academy
                  </h2>
                </div>

                <ul className="space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-brand-teal mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-brand-steel mb-0.5">Address</div>
                      <div className="text-base font-medium text-brand-white">
                        {SITE_CONFIG.address}
                      </div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-brand-teal mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-brand-steel mb-0.5">Email</div>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-base font-medium text-brand-white hover:text-brand-light-teal transition-colors underline underline-offset-4 cursor-pointer"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </li>
                  <li>
                    <div className="flex items-start gap-3.5">
                      <Phone className="w-5 h-5 text-brand-teal mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <div className="text-xs text-brand-steel mb-0.5">Phone Numbers</div>
                        <a
                          href={SITE_CONFIG.phonePrimaryHref}
                          className="font-mono-num text-base font-medium text-brand-white hover:text-brand-light-teal transition-colors cursor-pointer"
                        >
                          {SITE_CONFIG.phonePrimary}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-3.5 mt-1.5">
                      <a
                        href={SITE_CONFIG.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp Elite Academy on +91 9152223877"
                        className="inline-flex items-center justify-center text-brand-teal hover:text-brand-light-teal transition-colors cursor-pointer shrink-0"
                      >
                        <WhatsAppIcon className="w-5 h-5 shrink-0" />
                      </a>
                      <a
                        href={SITE_CONFIG.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Chat on WhatsApp with +91 9152223877"
                        className="font-mono-num text-base font-medium text-brand-white hover:text-brand-light-teal transition-colors cursor-pointer"
                      >
                        {SITE_CONFIG.phoneSecondary}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-brand-teal mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-brand-steel mb-0.5">Business Hours</div>
                      <div className="text-base font-medium text-brand-white">
                        {SITE_CONFIG.businessHours}
                      </div>
                    </div>
                  </li>
                </ul>

                <div className="pt-6 border-t border-brand-steel/20 space-y-4">
                  <div className="text-xs font-semibold tracking-[0.16em] uppercase text-brand-steel">
                    Social &amp; Messaging
                  </div>
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                    <MagneticAnchor
                      href={SITE_CONFIG.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-5 py-3 bg-brand-teal text-brand-dark-navy rounded-md text-sm font-semibold hover:bg-brand-light-teal transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>WhatsApp Us ({SITE_CONFIG.phoneSecondary})</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </MagneticAnchor>

                    <div className="grid grid-cols-2 gap-3">
                      <a
                        href={SITE_CONFIG.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between gap-2 px-4 py-2.5 border border-brand-steel/35 bg-brand-navy/60 rounded-md text-xs font-medium text-brand-light-grey hover:text-brand-white hover:border-brand-teal hover:bg-brand-navy transition-colors cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2 min-w-0">
                          <FacebookIcon className="w-4 h-4 shrink-0 text-brand-teal" />
                          <span className="truncate">{SITE_CONFIG.facebookLabel}</span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <a
                        href={SITE_CONFIG.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between gap-2 px-4 py-2.5 border border-brand-steel/35 bg-brand-navy/60 rounded-md text-xs font-medium text-brand-light-grey hover:text-brand-white hover:border-brand-teal hover:bg-brand-navy transition-colors cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2 min-w-0">
                          <InstagramIcon className="w-4 h-4 shrink-0 text-brand-teal" />
                          <span className="truncate">{SITE_CONFIG.instagramLabel}</span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7" data-anim="reveal">
              <div className="bg-brand-white border border-brand-light-grey/75 shadow-sm rounded-xl p-8 sm:p-10">
                <div className="mb-8 space-y-2">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-brand-slate">
                    <span className="w-2 h-2 rounded-full bg-brand-teal" aria-hidden="true" />
                    <span>Enquiry Form</span>
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                    Send us an Enquiry
                  </h2>
                  <p className="text-sm text-brand-slate">
                    We endeavour to answer all enquiries within 24 hours on business days.
                  </p>
                </div>

                <form
                  name="enquiry"
                  method="POST"
                  data-netlify="true"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-wider text-brand-navy mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        maxLength={100}
                        value={formData.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        onBlur={() => handleFieldBlur('fullName')}
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        aria-describedby={fieldErrors.fullName ? 'fullName-error' : undefined}
                        placeholder="Enter your full name"
                        className={`w-full px-4 py-3 text-sm bg-brand-surface border rounded-md text-brand-dark-navy placeholder:text-brand-muted-grey focus:bg-brand-white transition-colors ${
                          fieldErrors.fullName
                            ? 'border-red-600 focus:border-red-700'
                            : 'border-brand-light-grey/80 focus:border-brand-teal'
                        }`}
                      />
                      {fieldErrors.fullName && (
                        <p id="fullName-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-brand-navy mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        maxLength={160}
                        value={formData.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        onBlur={() => handleFieldBlur('email')}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                        placeholder="you@example.com"
                        className={`w-full px-4 py-3 text-sm bg-brand-surface border rounded-md text-brand-dark-navy placeholder:text-brand-muted-grey focus:bg-brand-white transition-colors ${
                          fieldErrors.email
                            ? 'border-red-600 focus:border-red-700'
                            : 'border-brand-light-grey/80 focus:border-brand-teal'
                        }`}
                      />
                      {fieldErrors.email && (
                        <p id="email-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-brand-navy mb-2"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        maxLength={30}
                        value={formData.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        onBlur={() => handleFieldBlur('phone')}
                        aria-invalid={Boolean(fieldErrors.phone)}
                        aria-describedby={fieldErrors.phone ? 'phone-error' : 'phone-hint'}
                        placeholder="+91 98XXXXXXXX"
                        className={`w-full px-4 py-3 text-sm font-mono-num bg-brand-surface border rounded-md text-brand-dark-navy placeholder:text-brand-muted-grey focus:bg-brand-white transition-colors ${
                          fieldErrors.phone
                            ? 'border-red-600 focus:border-red-700'
                            : 'border-brand-light-grey/80 focus:border-brand-teal'
                        }`}
                      />
                      {fieldErrors.phone ? (
                        <p id="phone-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                          {fieldErrors.phone}
                        </p>
                      ) : (
                        <p id="phone-hint" className="mt-1.5 text-[11px] text-brand-slate">
                          10-digit Indian mobile (starts with 6–9, optional +91) or international code
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="interestedCourse"
                        className="block text-xs font-semibold uppercase tracking-wider text-brand-navy mb-2"
                      >
                        Interested Course *
                      </label>
                      <select
                        id="interestedCourse"
                        name="interestedCourse"
                        required
                        value={formData.interestedCourse}
                        onChange={(e) => handleFieldChange('interestedCourse', e.target.value)}
                        onBlur={() => handleFieldBlur('interestedCourse')}
                        aria-invalid={Boolean(fieldErrors.interestedCourse)}
                        aria-describedby={fieldErrors.interestedCourse ? 'course-error' : undefined}
                        className={`w-full px-4 py-3 text-sm bg-brand-surface border rounded-md text-brand-dark-navy focus:bg-brand-white transition-colors cursor-pointer ${
                          fieldErrors.interestedCourse
                            ? 'border-red-600 focus:border-red-700'
                            : 'border-brand-light-grey/80 focus:border-brand-teal'
                        }`}
                      >
                        <option value="">Select a course or service</option>
                        {COURSE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.interestedCourse && (
                        <p id="course-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                          {fieldErrors.interestedCourse}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-wider text-brand-navy mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      maxLength={2000}
                      value={formData.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      onBlur={() => handleFieldBlur('message')}
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={fieldErrors.message ? 'message-error' : undefined}
                      placeholder="Tell us about your learning goals or accounting enquiry..."
                      className={`w-full px-4 py-3 text-sm bg-brand-surface border rounded-md text-brand-dark-navy placeholder:text-brand-muted-grey focus:bg-brand-white transition-colors resize-y ${
                        fieldErrors.message
                          ? 'border-red-600 focus:border-red-700'
                          : 'border-brand-light-grey/80 focus:border-brand-teal'
                      }`}
                    />
                    {fieldErrors.message && (
                      <p id="message-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {submitStatus && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`p-4 rounded-md border flex items-start gap-3 text-sm ${
                        submitStatus.type === 'success'
                          ? 'bg-brand-teal-tint text-brand-dark-navy border-brand-teal/60'
                          : 'bg-red-50 text-red-900 border-red-200'
                      }`}
                    >
                      {submitStatus.type === 'success' ? (
                        <CheckCircle2
                          className="w-5 h-5 shrink-0 mt-0.5 text-brand-teal"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle
                          className="w-5 h-5 shrink-0 mt-0.5 text-red-700"
                          aria-hidden="true"
                        />
                      )}
                      <span>{submitStatus.text}</span>
                    </div>
                  )}

                  <div className="pt-2">
                    <MagneticButton
                      type="submit"
                      disabled={submitting}
                      aria-busy={submitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm font-semibold bg-brand-teal text-brand-dark-navy rounded-md hover:bg-brand-light-teal shadow-sm disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                    >
                      {submitting ? (
                        <>
                          <LoaderCircle className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>Submitting Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Enquiry</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </>
                      )}
                    </MagneticButton>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
