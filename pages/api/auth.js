
import { serialize } from "cookie";

export default async function handler(req, res){
  const passEnv = process.env.ADMIN_PASSWORD || "";
  if(req.method === "POST"){
    const { password } = req.body || {};
    if(!password) return res.status(400).json({ ok:false, error:"PASSWORD_REQUIRED" });
    if(password !== passEnv) return res.status(401).json({ ok:false, error:"INVALID_PASSWORD" });
    const cookie = serialize("aromika_admin","ok",{
      httpOnly:true, secure: process.env.NODE_ENV === "production",
      path:"/", sameSite:"lax", maxAge: 60*60*8 // 8h
    });
    res.setHeader("Set-Cookie", cookie);
    return res.status(200).json({ ok:true });
  }
  if(req.method === "GET"){
    const isAdmin = req.cookies?.aromika_admin === "ok";
    return res.status(200).json({ ok: isAdmin });
  }
  if(req.method === "DELETE"){
    const cookie = serialize("aromika_admin","",{
      httpOnly:true, secure: process.env.NODE_ENV === "production",
      path:"/", sameSite:"lax", maxAge: 0
    });
    res.setHeader("Set-Cookie", cookie);
    return res.status(200).json({ ok:true });
  }
  return res.status(405).json({ ok:false });
}
