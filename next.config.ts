import type { NextConfig } from "next";

const VOICE_URL = "https://voice.callora.agency";
const MESSAGE_URL = "https://message.callora.agency";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/callora-msg", destination: MESSAGE_URL, permanent: true },
      // Sector pages moved to the Voice AI site: keep their search ranking.
      { source: "/pour-les/:secteur", destination: `${VOICE_URL}/pour-les/:secteur`, permanent: true },
    ];
  },
  images: {
    contentDispositionType: "inline",
  },
};

export default nextConfig;
