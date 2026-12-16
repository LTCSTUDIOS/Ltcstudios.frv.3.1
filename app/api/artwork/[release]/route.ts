import {NextResponse} from "next/server";
import artwork from "../../../data/artwork.json";
const covers:Record<string,string>={
 ...Object.fromEntries(Object.entries(artwork).map(([id,t])=>[id,t.cover])),
 "faux-depart":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/95/85/af/9585af01-2d0c-977c-c90f-18bddfe6cc4d/c461383d-df15-4921-9b60-9dcfcfd28360.jpg/600x600bb.jpg",
 "residents":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/1e/6e/79/1e6e790a-59bf-748d-d426-d75bc72e9cef/b75350df-3e7f-4c31-a59f-a0300257c585.jpg/600x600bb.jpg"
};
export async function GET(_request:Request,{params}:{params:Promise<{release:string}>}){
 const {release}=await params;
 if(!Object.hasOwn(covers,release))return new NextResponse(null,{status:404});
 try{
 const response=await fetch(covers[release],{next:{revalidate:86400},signal:AbortSignal.timeout(6000),redirect:"error"});
 const type=response.headers.get("content-type")??"";
 if(!response.ok||!/^image\/(jpeg|webp|png)(;|$)/i.test(type))return new NextResponse(null,{status:502});
 const bytes=await response.arrayBuffer();
 if(bytes.byteLength>2_000_000)return new NextResponse(null,{status:502});
 return new NextResponse(bytes,{headers:{"Content-Type":type,"Cache-Control":"public, max-age=3600, s-maxage=86400","X-Content-Type-Options":"nosniff"}});
 }catch{return new NextResponse(null,{status:502});}
}
