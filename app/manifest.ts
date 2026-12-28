import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/admin",
    name: "YOD CLOTHING — MANAGER",
    short_name: "YOD MANAGER",
    description: "Panel privado para gestionar YOD CLOTHING.",
    start_url: "/admin",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f3f1ec",
    theme_color: "#171715",
    icons: [{ src: "/icons/yot-manager.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" }],
    shortcuts: [{ name: "Abrir pedidos", short_name: "Pedidos", url: "/admin" }]
  };
}