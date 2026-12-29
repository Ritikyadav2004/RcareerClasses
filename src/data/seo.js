// Base site URL for canonical tags, Open Graph, and SEO metadata.
// Set VITE_SITE_URL in Vercel Environment Variables if your .vercel.app or custom domain differs.
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://rcareer.vercel.app'
).replace(/\/+$/, '');
