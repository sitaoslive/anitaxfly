import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_FOUNDER_DATA } from "@/lib/data/live-platform-store";

const reply = (body: object, status = 200) => NextResponse.json(body, {status, headers: {"Cache-Control":"no-store"}});
async function handle(req: NextRequest, write: boolean) {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return reply({error:"Base de datos no configurada"},503);
    const token = req.headers.get("authorization")?.match(/^Bearer (.+)$/i)?.[1] || req.cookies.get("sb-access-token")?.value;
    if (!token) return reply({error:"Inicia sesión"},401);
    if (write && req.headers.get("origin") !== new URL(req.url).origin) return reply({error:"Origen no autorizado"},403);
    const headers = {apikey:key, Authorization:"Bearer "+token, "Content-Type":"application/json"};
    const userRes = await fetch(url+"/auth/v1/user",{headers,cache:"no-store"});
    if (!userRes.ok) return reply({error:"Sesión no válida"},401);
    const user = await userRes.json();
    if (typeof user.id !== "string") return reply({error:"Sesión no válida"},401);
    const roles = await fetch(url+"/rest/v1/user_roles?select=role_code&user_id=eq."+encodeURIComponent(user.id)+"&role_code=in.(founder,super_admin)",{headers,cache:"no-store"});
    if (!roles.ok || !(await roles.json()).length) return reply({error:"Acceso restringido"},403);
    const endpoint = url+"/rest/v1/founder_private_config";
    if (!write) {
      const res = await fetch(endpoint+"?select=config&owner_id=eq."+encodeURIComponent(user.id),{headers,cache:"no-store"});
      if (!res.ok) return reply({error:"No se pudo consultar tu configuración"},503);
      const rows = await res.json();
      return reply({success:true,config:{...DEFAULT_FOUNDER_DATA,...(rows[0]?.config || {})}});
    }
    const raw = await req.text();
    if (raw.length > 100000) return reply({error:"Datos demasiado extensos"},413);
    const body = JSON.parse(raw);
    if (!body.config || typeof body.config !== "object" || Array.isArray(body.config)) return reply({error:"Configuración inválida"},400);
    const config: Record<string,unknown> = {};
    for (const [k,v] of Object.entries(body.config)) {
      if (Object.prototype.hasOwnProperty.call(DEFAULT_FOUNDER_DATA,k)) config[k]=v;
    }
    const updated_at = new Date().toISOString();
    const res = await fetch(endpoint+"?on_conflict=owner_id",{method:"POST",headers:{...headers,Prefer:"resolution=merge-duplicates,return=representation"},body:JSON.stringify({owner_id:user.id,config,updated_at}),cache:"no-store"});
    if (!res.ok) return reply({error:"No se confirmó el guardado"},503);
    return reply({success:true,config});
  } catch { return reply({error:"No se pudo completar la operación"},500); }
}
export async function GET(req: NextRequest) {return handle(req,false);}
export async function POST(req: NextRequest) {return handle(req,true);}
