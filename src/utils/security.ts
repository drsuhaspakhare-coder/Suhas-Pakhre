export interface SanitizedContact {
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  youtube: string;
  twitter: string;
  instagram: string;
}

const CONTROL_CHARS_REGEX = /[\u0000-\u001F\u007F]/g;
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

export function sanitizePlainText(
  raw: unknown,
  fallback: string,
  maxLength = 240
): string {
  if (typeof raw !== 'string') return fallback;
  const cleaned = raw.replace(CONTROL_CHARS_REGEX, '').trim().slice(0, maxLength);
  return cleaned || fallback;
}

export function sanitizeOptionalText(raw: unknown, maxLength = 80): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(CONTROL_CHARS_REGEX, '').trim().slice(0, maxLength);
}

export function sanitizeEmail(raw: unknown, fallback: string): string {
  if (typeof raw !== 'string') return fallback;
  const cleaned = raw.replace(CONTROL_CHARS_REGEX, '').trim().slice(0, 160);
  if (!cleaned || !EMAIL_REGEX.test(cleaned)) {
    return fallback;
  }
  return cleaned;
}

export function isValidEmailInput(raw: string): boolean {
  const cleaned = raw.replace(CONTROL_CHARS_REGEX, '').trim();
  return cleaned.length <= 160 && EMAIL_REGEX.test(cleaned);
}

export function sanitizePhone(raw: unknown, maxLength = 32): string {
  if (typeof raw !== 'string') return '';
  const cleaned = raw.replace(/[^+\d\s().-]/g, '').trim().slice(0, maxLength);
  if (
    !cleaned ||
    cleaned.includes('00000') ||
    cleaned.toLowerCase().includes('add verified')
  ) {
    return '';
  }
  return cleaned;
}

export function isSafeHttpUrl(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.replace(CONTROL_CHARS_REGEX, '').trim();
  if (!trimmed || trimmed.length > 512) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function sanitizeContactRecord(
  raw: unknown,
  defaults: SanitizedContact
): SanitizedContact {
  if (!raw || typeof raw !== 'object') {
    return { ...defaults };
  }

  const record = raw as Record<string, unknown>;

  const rawEmail = sanitizeOptionalText(record.email, 160);
  const email =
    !rawEmail || rawEmail.includes('Placeholder')
      ? defaults.email
      : sanitizeEmail(rawEmail, defaults.email);

  const phone = sanitizePhone(record.phone);
  const address = sanitizePlainText(record.address, defaults.address, 260);
  const linkedin = isSafeHttpUrl(record.linkedin) ?? '';
  const youtube = isSafeHttpUrl(record.youtube) ?? '';
  const twitter = isSafeHttpUrl(record.twitter) ?? '';
  const instagram =
    sanitizeOptionalText(record.instagram, 512) === ''
      ? defaults.instagram
      : (isSafeHttpUrl(record.instagram) ?? defaults.instagram);

  return {
    email,
    phone,
    address,
    linkedin,
    youtube,
    twitter,
    instagram,
  };
}
