import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "3S Softech Ltd. — Task Management",
    short_name: "3S Softech",
    description:
      "A focused task management product by 3S Softech Ltd. — Taking Technology Forward.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f6f7",
    theme_color: "#fdcb0a",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/3s-icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
