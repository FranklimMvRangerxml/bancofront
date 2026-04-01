/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // Habilita la exportación estática
  images: {
    unoptimized: true, // Deshabilita la optimización de imágenes para permitir la exportación
  },
  async headers() {
    return [
      {
        source: "/api/:path*", // O la ruta específica de tu API
        headers: [
          { key: "Access-Control-Allow-Credentials", value: "true" }, // Si usas cookies
          { key: "Access-Control-Allow-Origin", value: "*" }, // O un dominio específico en producción
          {
            key: "Access-Control-Allow-Methods",
            value: "GET, POST, PUT, DELETE, OPTIONS",
          }, // Métodos permitidos
          {
            key: "Access-Control-Allow-Headers",
            value: "Authorization, Content-Type",
          }, // Headers permitidos
        ],
      },
    ];
  },
};

export default nextConfig;
