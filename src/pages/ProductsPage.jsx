
import {useEffect,useState,useMemo} from 'react';
import axios from 'axios';
import useDebounce from '../hooks/useDebounce';
import {useCart} from '../context/CartContext';
export default function(){
const [products,setProducts]=useState([]),[search,setSearch]=useState('');
const deb=useDebounce(search,300); const {add,cart}=useCart();
useEffect(()=>{axios.get('https://dummyjson.com/products').then(r=>setProducts(r.data.products));},[]);
const filtered=useMemo(()=>products.filter(p=>p.title.toLowerCase().includes(deb.toLowerCase())),[products,deb]);
return <div><h1>🛍️ E-Commerce Dashboard</h1><div className='search-container'><input type='text' placeholder='Search products...' onChange={e=>setSearch(e.target.value)}/></div>
<div className='grid'>{filtered.map(p=>{const cartItem=cart.find(i=>i.id===p.id);return <div className='card' key={p.id}><img src={p.thumbnail}/><h3>{p.title}</h3><p>${p.price.toFixed(2)}</p><button onClick={()=>add(p)} className='add-btn'>{cartItem?<><span className='btn-text'>🛒 Add To Cart</span><span className='qty-badge'>{cartItem.qty}</span></>:'🛒 Add To Cart'}</button></div>})}</div></div>
}
