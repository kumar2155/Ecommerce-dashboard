
import {Routes,Route,Link} from 'react-router-dom';
import ProductsPage from './pages/ProductsPage';
import CartPage from './pages/CartPage';
export default function App(){
return <>
<nav><Link to='/'>🏠 Products</Link><Link to='/cart'>🛒 Cart</Link></nav>
<Routes><Route path='/' element={<ProductsPage/>}/><Route path='/cart' element={<CartPage/>}/></Routes>
</>
}
