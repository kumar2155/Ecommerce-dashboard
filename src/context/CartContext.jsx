
import {createContext,useState,useContext} from 'react';
const CartContext=createContext();
export const CartProvider=({children})=>{
const [cart,setCart]=useState([]);
const add=(p)=>setCart(c=>{const e=c.find(i=>i.id===p.id);return e?c.map(i=>i.id===p.id?{...i,qty:i.qty+1}:i):[...c,{...p,qty:1}]});
const remove=(id)=>setCart(c=>c.filter(i=>i.id!==id));
return <CartContext.Provider value={{cart,add,remove,setCart}}>{children}</CartContext.Provider>
};
export const useCart=()=>useContext(CartContext);
