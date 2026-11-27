// Experimental SKPORT binding test. Never persists credentials or sends them to our server.
const origin='https://zonai.skport.com';
async function request(path,cred,headers={}){
 const res=await fetch(origin+path,{headers:{cred,'sk-language':'en',...headers},credentials:'omit',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000)});
 const body=await res.json().catch(()=>null);
 if(!res.ok||!body||Number(body.code)!==0||!body.data)throw Error('SKPORT rejected '+(path.includes('refresh')?'credential refresh':'account binding')+' (HTTP '+res.status+', API '+String(body?.code??'unknown')+').');
 return body.data;
}
export async function probeSkport(cred){
 const refreshed=await request('/web/v1/auth/refresh',cred);
 const salt=refreshed.salt||refreshed.token;
 if(typeof salt!=='string'||!salt)throw Error('SKPORT did not return a signing key.');
 const path='/api/v1/game/player/binding',timestamp=String(Math.floor(Date.now()/1000)),profile={platform:'3',timestamp,dId:'',vName:'1.0.0'};
 const enc=new TextEncoder(),key=await crypto.subtle.importKey('raw',enc.encode(salt),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 const sig=await crypto.subtle.sign('HMAC',key,enc.encode(path+timestamp+JSON.stringify(profile)));
 const sign=globalThis.md5(Array.from(new Uint8Array(sig),x=>x.toString(16).padStart(2,'0')).join(''));
 const data=await request(path,cred,{...profile,sign});
 if(!Array.isArray(data.list))throw Error('Unexpected SKPORT account binding response.');
 return data.list.map(g=>({game:String(g.appCode||'unknown'),count:Array.isArray(g.bindingList)?g.bindingList.length:0}));
}
