import {createContext,useContext} from 'react'
import {products as original,saturdayPrices as base,type Lang} from './content'
type Entry={sku:string,active:boolean,price:number,name:Record<Lang,string>,description?:Record<Lang,string>}
export const Catalog=createContext<Record<string,Entry>>({})
export function useProducts(){
 const rows=useContext(Catalog)
 const products=original.map(p=>({...p,name:rows[p.id]?.name??p.name,description:rows[p.id]?.description??p.description,price:rows[p.id]?.price??p.price,active:rows[p.id]?.active??true}))
 const saturdayPrices={hallacas:rows.hallacas?.price??base.hallacas,arabes:rows['empanadas-arabes']?.price??base.arabes,pasteles:rows.pasteles?.price??base.pasteles}
 return {rows,products,saturdayPrices}
}
