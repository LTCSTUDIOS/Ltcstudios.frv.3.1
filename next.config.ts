import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/seaklone", destination: "/marques/seaklone", permanent: true },
      {source:"/rdlo",destination:"/artistes/rdlo",permanent:true},
      { source: "/skylen", destination: "/artistes/skylen", permanent: true },
      { source: "/wolfibeat", destination: "/marques/wolfibeat", permanent: true },
      { source: "/tom-a-la-prod", destination: "/marques/tom-a-la-prod", permanent: true },
    ];
  },
  images: {
    unoptimized: true,
    remotePatterns: [{protocol:"https",hostname:"is1-ssl.mzstatic.com",pathname:"/image/thumb/**"}],
  },
};

export default nextConfig;
