/** @type {import('next').NextConfig} */
// Si publicas en https://usuario.github.io/nombre-repo (no en usuario.github.io),
// define NEXT_PUBLIC_BASE_PATH=/nombre-repo antes de hacer el build.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: "export",          // genera la carpeta /out con HTML estático
  images: { unoptimized: true },
  trailingSlash: true,
  basePath,
  reactStrictMode: true,
};

export default nextConfig;
