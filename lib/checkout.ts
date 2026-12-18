let sending=false
export async function checkout(summary:string,lang:string,payload:object){
 if(sending)return
 sending=true
 try{
 const body=JSON.stringify(payload)
 const fingerprint=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(body)))).join('-')
 const storage='crunch:'+fingerprint
 const key=sessionStorage.getItem(storage)||crypto.randomUUID()
 sessionStorage.setItem(storage,key)
 const result=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json','Idempotency-Key':key},body})
 if(!result.ok)throw Error()
 const {ref}=await result.json()
 if(!/^MC-[A-F0-9]{12}$/.test(ref))throw Error()
 window.location.assign('https://wa.me/573246402930?text='+encodeURIComponent(summary+'\n\n'+(lang==='es'?'Solicitud pendiente':'Pending request')+' · '+ref))
 }catch{
 alert(lang==='es'?'No pudimos verificar la solicitud. Revisa la fecha, el teléfono y los precios. Intenta de nuevo.':'We could not verify your request. Check the date, phone and prices, then retry.')
 }finally{sending=false}
}
