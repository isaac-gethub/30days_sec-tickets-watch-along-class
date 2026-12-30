// Lesson files are served only to signed-in, enrolled users. Everything not listed in OPEN is locked.
// OPEN = the sign-in page, the engine files and the three free demo days.
const API='https://blfgwysgekfqhcafofhe.supabase.co/rest/v1/rpc/d30_is_enrolled';
const KEY='sb_publishable_ThLetpd4hj49fjce-kXoFA_v4ghwIqV';
const OPEN=new Set(["/","/index.html","/index","/world.js","/storylinks.js","/sim.js","/sim.css","/apps_menu.js","/manifest.json","/sw.js","/icon-192.png","/icon-512.png","/favicon.ico","/demo_data.js","/shots/SX-02_193_start.webp","/shots/SX-04_204_type_tcode.webp","/shots/GR-10_184_program_typed.webp","/shots/C4-15_NWBC_typed.webp","/shots/C4-16_NWBC_screen.webp","/shots/C6-03_FF_ids.webp","/shots/C5H-12_NWBC_request.webp","/shots/S4-24_150_type_tcode.webp","/shots/S4-24_151_stop_screen.webp","/shots/S4-15_090_type_tcode.webp","/shots/S4-17_107_type_tcode.webp","/shots/S4-17_108_stop_screen.webp","/shots/S4-15_091_stop_screen.webp","/shots/S4-02_008_type_tcode.webp","/shots/S4-02_009_stop_screen.webp","/shots/S4-03_017_type_tcode.webp","/shots/S4-03_018_stop_screen.webp","/shots/S4-04_025_type_tcode.webp","/shots/S4-04_026_stop_screen.webp","/shots/S4-16_098_type_tcode.webp","/shots/S4-16_099_stop_screen.webp","/shots/C6-01_FLP_typed.webp","/shots/C5H-11_FLP_home.webp","/shots/S4-05_033_type_tcode.webp","/shots/S4-05_034_stop_screen.webp","/shots/C5H-05_SU01_roles.webp","/shots/FI-03_165_type_tcode.webp","/shots/FI-03_166_stop_screen.webp","/shots/FI-02_163_type_tcode.webp","/shots/FI-02_164_stop_screen.webp","/shots/FI-05_167_type_tcode.webp","/shots/FI-05_168_stop_screen.webp","/audio/cues_d03.json","/audio/d03_s0.mp3","/audio/d03_s1.mp3","/audio/d03_s2.mp3","/audio/d03_s3.mp3","/audio/d03_s4.mp3","/audio/d03_s5.mp3","/audio/d03_s6.mp3","/audio/d03_s7.mp3","/audio/cues_d06.json","/audio/d06_s0.mp3","/audio/d06_s1.mp3","/audio/d06_s2.mp3","/audio/d06_s3.mp3","/audio/d06_s4.mp3","/audio/d06_s5.mp3","/audio/d06_s6.mp3","/audio/d06_s7.mp3","/audio/cues_d09.json","/audio/d09_s0.mp3","/audio/d09_s1.mp3","/audio/d09_s2.mp3","/audio/d09_s3.mp3","/audio/d09_s4.mp3","/audio/d09_s5.mp3","/audio/d09_s6.mp3"]);
const SEEN=new Map(); // token -> time until which it is trusted
export default async function middleware(req){
  if(OPEN.has(new URL(req.url).pathname))return;
  const m=(req.headers.get('cookie')||'').match(/(?:^|;\s*)wa_at=([A-Za-z0-9._-]+)/);
  if(m){
    if(SEEN.get(m[1])>Date.now())return;
    try{
      const r=await fetch(API,{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+m[1],'Content-Type':'application/json'},body:'{}'});
      if(r.ok&&(await r.json())===true){if(SEEN.size>500)SEEN.clear();SEEN.set(m[1],Date.now()+60000);return}
    }catch(e){}
  }
  return new Response('Please sign in.',{status:401,headers:{'content-type':'text/plain; charset=utf-8','cache-control':'no-store'}});
}
