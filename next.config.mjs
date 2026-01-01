/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactStrictMode: true,
  output: 'export',
  trailingSlash: true,
  transpilePackages: ['three', '@react-three/drei', '@react-three/fiber', '@react-three/postprocessing', 'postprocessing'],
  images: {
    unoptimized: true
  }
};

export default nextConfig;
