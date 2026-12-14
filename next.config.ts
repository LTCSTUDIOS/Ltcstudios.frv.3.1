import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {source:"/marques/seaklone/:path*",destination:"/artistes/seaklone/:path*",permanent:true},
      {source:"/marques/wolfibeat/:path*",destination:"/beatmakers/wolfibeat/:path*",permanent:true},
      {source:"/marques/tom-a-la-prod/:path*",destination:"/ingenieurs-son/tom-a-la-prod/:path*",permanent:true},
      { source: "/seaklone", destination: "/artistes/seaklone", permanent: true },
      {source:"/rdlo",destination:"/artistes/rdlo",permanent:true},
      { source: "/skylen", destination: "/artistes/skylen", permanent: true },
      { source: "/wolfibeat", destination: "/beatmakers/wolfibeat", permanent: true },
      { source: "/tom-a-la-prod", destination: "/ingenieurs-son/tom-a-la-prod", permanent: true },
    ];
  },
  images: {
    unoptimized: true,
    remotePatterns: [{protocol:"https",hostname:"is1-ssl.mzstatic.com",pathname:"/image/thumb/**"}],
  },
};

export default nextConfig;
