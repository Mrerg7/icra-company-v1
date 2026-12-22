export const SITE_URL = 'https://icra.company';
export const SITE_NAME = 'icra.company';
export const ACQUISITION_EMAIL = 'sales@desertrich.com';
export const GOOGLE_SITE_VERIFICATION = '';

/** Local optimized hero / OG WebP */
export const HERO_IMAGE_URL = `${SITE_URL}/images/icra-company-hero.webp`;

export const DISCLAIMER =
  'This site is a concept presentation for the domain name icra.company and is not an operating business, consulting firm, or service provider. Sale is for the domain name only — no business, software, trademarks, or client assets are included. Any transaction will be completed through an escrow provider chosen by buyer and seller. All statistics and references to industry context are based on publicly available information and are provided for informational purposes only.';

export function acquisitionMailto(subject?: string, body?: string): string {
  const parts = [`subject=${encodeURIComponent(subject ?? `Offer: ${SITE_NAME}`)}`];
  if (body) parts.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${ACQUISITION_EMAIL}?${parts.join('&')}`;
}
