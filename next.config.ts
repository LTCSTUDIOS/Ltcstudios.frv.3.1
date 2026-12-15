import aliases from "./app/data/aliases.json";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return Object.entries(aliases).flatMap(([name,destination])=>[name,name.toLowerCase()].map(source=>({source,destination})));
  },
  async redirects() {
    return [
      {source:"/marques/seaklone/:path*",destination:"/artistes/seaklone/:path*",permanent:true},
      {source:"/marques/wolfibeat/:path*",destination:"/beatmakers/wolfibeat/:path*",permanent:true},
      {source:"/marques/tom-a-la-prod/:path*",destination:"/ingenieurs-son/tom-a-la-prod/:path*",permanent:true},
      { source: "/tom-a-la-prod", destination: "/ingenieurs-son/tom-a-la-prod", permanent: true },
    ];
  },
  images: {
    unoptimized: true,
    remotePatterns: [{protocol:"https",hostname:"is1-ssl.mzstatic.com",pathname:"/image/thumb/**"}],
  },
};

export default nextConfig;
