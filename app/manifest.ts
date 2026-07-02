import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ผจญภัยเมืองพยัญชนะไทย 44 ตัว",
    short_name: "เมืองพยัญชนะ",
    description: "เกมเรียนรู้พยัญชนะไทยสำหรับเด็ก",
    start_url: "/",
    display: "standalone",
    background_color: "#32bdf2",
    theme_color: "#168fd3",
    orientation: "portrait",
    icons: [
      { src: "/assets/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/assets/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
