import {createHmac} from 'node:crypto'
async function forward(req:Request,read=false){
 try{
 const secret=process.env.CRUNCH_SECRET,url=process.env.OFFICE_URL
 if(!secret||secret.length<32||!url||(!url.startsWith('https://')&&!/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(url)))throw Error()
 if(!read&&(req.headers.get('origin')!==(process.env.STOREFRONT_URL??'https://misscrunch.vercel.app')||req.headers.get('content-type')!=='application/json'))return new Response(null,{status:403})
 if(!read&&Number(req.headers.get('content-length')??Infinity)>20000)return new Response(null,{status:413})
 const h=(s:string)=>createHmac('sha256',secret).update(s).digest('hex')
 const body=read?{action:'catalog'}:{...await req.json(),action:'order',source:'Web'}
 const raw=JSON.stringify({body,key:req.headers.get('idempotency-key'),bucket:h(req.headers.get('x-vercel-forwarded-for')??'local')})
 const t=Math.floor(Date.now()/1000)
 const res=await fetch(url+'/api/crunch',{method:'POST',redirect:'error',signal:AbortSignal.timeout(12000),cache:'no-store',headers:{'Content-Type':'application/json','x-crunch':'t='+t+',v1='+h(t+'.'+raw)},body:raw})
 if(!res.ok)return Response.json({error:'CHECKOUT_FAILED'},{status:res.status})
 const data=await res.json()
 return Response.json(read?data:{ref:data.ref},{headers:{'Cache-Control':'no-store'}})
 }catch{return Response.json({error:'UNAVAILABLE'},{status:503})}
}
export const POST=(r:Request)=>forward(r)
export const GET=(r:Request)=>forward(r,true)
