"use client";
import {useState} from "react";
import {createClient} from "@supabase/supabase-js";
const url=process.env.NEXT_PUBLIC_SUPABASE_URL||"";
const key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY||"";
const db=url&&key?createClient(url,key):null;
export default function ResetPassword(){
 const [password,setPassword]=useState("");
 const [message,setMessage]=useState("");
 const [busy,setBusy]=useState(false);
 async function update(e:React.FormEvent){e.preventDefault();if(!db)return;setBusy(true);const {error}=await db.auth.updateUser({password});setMessage(error?.message||"Contraseña actualizada. Ya puedes volver al acceso de administración.");setBusy(false)}
 return <main className="admin-wrap"><form className="login-card" onSubmit={update}><p className="eyebrow">YOT CLOTHING / PRIVATE AREA</p><h1>NEW<br/><em>PASSWORD.</em></h1><label>Nueva contraseña<input type="password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="admin-primary" disabled={busy}>GUARDAR CONTRASEÑA</button>{message&&<p>{message}</p>}<small>Usa al menos 8 caracteres. No compartas tu contraseña.</small></form></main>
}
