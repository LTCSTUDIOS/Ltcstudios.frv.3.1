import {access,noStore,validId} from "../server";
import {guide} from "./pdf";

export async function GET(request:Request){
  const id=new URL(request.url).searchParams.get("order");
  if(!validId(id) || !(await access(id))?.active)
    return new Response("Accès indisponible.",{status:404,headers:noStore});
  return new Response(guide(id.slice(0,8)),{headers:{
    ...noStore,"Content-Type":"application/pdf","Content-Disposition":'attachment; filename="ltc-ecouter-un-mix.pdf"'
  }});
}
