// Old WordPress addresses redirect to their new home, so links from local
// authority directories, Indeed and search results keep working after the switch.
/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: { formats: ['image/webp'] },
  async redirects() {
    return [
      { source: '/our-homes/childrens-homes', destination: '/our-homes', permanent: true },
      { source: '/our-homes/supported-accommodation', destination: '/our-homes/brook-house', permanent: true },
      { source: '/our-practice', destination: '/about', permanent: true },
      // How we care removed 16 Dec 2026 (Sam): its content moved to About, Referrals and the families page.
      { source: '/how-we-care', destination: '/about', permanent: true },
      { source: '/downloads', destination: '/documents', permanent: true },
      { source: '/make-a-referral', destination: '/referrals', permanent: true },
      { source: '/privacy-policy', destination: '/privacy', permanent: true },
      { source: '/upload-your-cv', destination: '/careers', permanent: true },
      { source: '/wp-content/:path*', destination: '/', permanent: false },
    ];
  },
};
export default nextConfig;
