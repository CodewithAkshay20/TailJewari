import { navigate, useNavigate } from "react-router-dom";
import { useCart } from "./cartcontext";
function CartPage()
{
    const {cart,UpdateQty,RemoveFromCart,TotalPrice}=useCart();
    const navigate=useNavigate();
    if(cart.length===0) //agar cart khali ho to.
    {
        return<h1>Cart khali hai , pahle cart me kuch add karo!</h1>
    }
     //total nikana

     /*let total=0;
     cart.forEach((item)=>{
        total=total+item.price*item.qty;

     });*/
     return(<div>
        <h1 className="bg-yellow-900 text-center">Mera Cart</h1>
        {
            cart.map((item)=>(
                <div key={item.id}>
                    <h2>Name: {item.name}</h2>
                    <p>Price: ₹{item.price}</p>
                    <span>Qty: {item.qty}</span><></>
                    <button onClick={()=>UpdateQty(item.id,"inc")} className="bg-black-900">+</button>
                    <button onClick={()=>UpdateQty(item.id,"dec")} className="bg-black-900">-</button>
                    <p>Item Total: {item.price*item.qty}</p>
                    <button onClick={()=>RemoveFromCart(item.id)} className="bg-black-900 rounded">Remove</button>
                 </div>))}
        <h3>Total: ₹{TotalPrice}</h3>
        <button onClick={()=>navigate("/checkout")}style={{background:"green",borderRadius:"50px", padding:"5px",margin:"5px"}}>Buy Now-₹{TotalPrice}</button>
        </div>)
}
export default CartPage;