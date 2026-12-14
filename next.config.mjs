/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  // permitir que next/image optimice imagenes nasa
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.nasa.gov",
        port: "",
        pathname: "/**"
      }
    ]
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
