import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Beyond the Stops Rides",
    short_name: "BTS Rides",
    description:
      "Stories, sights and sounds that unfold as you travel through the city.",
    start_url: "/tours",
    display: "standalone",
    background_color: "#F8F7F4",
    theme_color: "#373737",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
