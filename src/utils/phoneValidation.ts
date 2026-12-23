import {parsePhoneNumberFromString} from 'libphonenumber-js/min';

export const INVALID_MOBILE_MESSAGE = 'Please enter a valid mobile number';

/**
 * Validates Indian and international mobile/phone numbers consistently across
 * frontend and backend:
 * - Indian domestic numbers (no "+"): exactly 10 digits starting with 6, 7, 8, or 9.
 * - Indian numbers with "+91": "+91" followed by exactly 10 digits starting with 6, 7, 8, or 9.
 * - International numbers ("+" prefix): validated strictly against official ITU/country-code rules.
 * - Rejects alphabets, invalid special characters, extra/missing digits, and malformed separators.
 */
export function validateMobileNumber(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'Mobile number is required.';
  }

  // Allow only an optional leading "+", digits, spaces, and hyphens
  if (!/^\+?[\d\s-]+$/.test(trimmed)) {
    return INVALID_MOBILE_MESSAGE;
  }

  // Reject malformed separator placement (e.g. "+-", "--", leading/trailing "-")
  if (/--|\+\s*-|-$/.test(trimmed) || trimmed.startsWith('+-') || trimmed.startsWith('-')) {
    return INVALID_MOBILE_MESSAGE;
  }

  const normalized = trimmed.replace(/[\s-]/g, '');

  // Domestic Indian mobile number (no country code prefix)
  if (!normalized.startsWith('+')) {
    return /^[6-9]\d{9}$/.test(normalized) ? undefined : INVALID_MOBILE_MESSAGE;
  }

  // International Indian mobile number (+91)
  if (normalized.startsWith('+91')) {
    return /^\+91[6-9]\d{9}$/.test(normalized) ? undefined : INVALID_MOBILE_MESSAGE;
  }

  // Reject impossible country codes starting with +0 and enforce ITU E.164 digit bounds (7–15)
  const digitsOnly = normalized.slice(1);
  if (!/^[1-9]\d{6,14}$/.test(digitsOnly)) {
    return INVALID_MOBILE_MESSAGE;
  }

  const parsed = parsePhoneNumberFromString(normalized);
  if (!parsed || !parsed.isValid() || parsed.number !== normalized) {
    return INVALID_MOBILE_MESSAGE;
  }

  return undefined;
}
