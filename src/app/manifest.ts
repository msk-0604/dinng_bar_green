import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "自然とお肉 green",
    short_name: "green",
    description: "炭焼きと土鍋ごはんの居酒屋 自然とお肉 green",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f4ed",
    theme_color: "#395845",
    icons: [
      {
        src: "/icon.png",
        sizes: "150x150",
        type: "image/png",
      },
    ],
  };
}
