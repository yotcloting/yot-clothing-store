import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/admin",
    name: "YOT CLOTHING — MANAGER",
    short_name: "YOT MANAGER",
    description: "Panel privado para gestionar YOT CLOTHING.",
    start_url: "/admin",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f3f1ec",
    theme_color: "#171715",
    icons: [{ src: "/icons/yot-manager.svg", sizes: "any", type: "image/svg+xml", purpose: "any maskable" }],
    shortcuts: [{ name: "Abrir pedidos", short_name: "Pedidos", url: "/admin" }]
  };
}