/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: process.env.NODE_ENV === "production",
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/static/**",
      },
    ],
  },
};

export default nextConfig;
