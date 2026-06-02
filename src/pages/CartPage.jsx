
import {useCart} from '../context/CartContext';
export default function(){
const {cart,remove}=useCart();
const total=cart.reduce((a,b)=>a+b.price*b.qty,0);
const itemCount=cart.reduce((a,b)=>a+b.qty,0);
return <div className='cart-container'><h1 className='cart-title'>Cart</h1>{cart.length===0?<p className='empty-cart'>Your cart is empty</p>:<><div className='cart-items'>{cart.map(i=><div key={i.id} className='cart-item'><img src={i.thumbnail} alt={i.title} /><div className='item-details'><h3>{i.title}</h3><p>Price: ${i.price.toFixed(2)}</p><p>Quantity: {i.qty}</p><p>Subtotal: ${(i.price*i.qty).toFixed(2)}</p></div><button onClick={()=>remove(i.id)} className='remove-btn'>Remove</button></div>)}</div><div className='cart-summary'><div className='summary-row'><span>Items:</span><span>{itemCount}</span></div><div className='summary-row'><span>Subtotal:</span><span>${total.toFixed(2)}</span></div><div className='summary-row total'><span>Total:</span><span className='summary-total-value'>${total.toFixed(2)}</span></div></div></>}</div>
}
