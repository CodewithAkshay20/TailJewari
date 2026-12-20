import {useWishlist} from './wishlistcontext'
import { useCart } from "./cartcontext";
function WishlistPage(){
const {AddToCart}=useCart();
const {Wishlist,toggleWishlist}=useWishlist();
if(Wishlist.length===0) return <h2>Wishlist khali hai</h2>

    return(
        <div>
            <h1>My Wishlist</h1>
            {
            Wishlist.map((item)=>(

                <div key={item.id}>
                    <img src={item.image} width="100" />
                    <h1>{item.name}</h1>
                    <p>{item.price}</p>
                    <button onClick={()=>AddToCart(item)} style={{background:"green", borderRadius:"50px",
                        padding:"10px",border:"1px solid #ddd"}}>Add to Cart</button>
                    <button onClick={()=>toggleWishlist(item)} style={{background:"green", borderRadius:"50px",
                        padding:"10px",border:"1px solid #ddd"}}>Remove from Wishlist</button>
                </div>)
            )
            }
        </div>
    );
}
export default WishlistPage;