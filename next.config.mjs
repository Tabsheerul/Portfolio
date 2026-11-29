/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizePackageImports: [
      'gsap',
      'three',
      'lucide-react',
      '@react-three/fiber',
      '@react-three/drei',
    ],
  },
};

export default nextConfig;
