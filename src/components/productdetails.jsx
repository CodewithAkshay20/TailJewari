import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "./cartcontext";

function ProductDetails(){
    const {AddToCart}=useCart();
    const {id}=useParams();
    //products wale array se us id wala product ko dhoondho
    const product=products.find((p)=>String(p.id)===id);
    return(
        <div>
            <img src={product.image} alt={product.name} />
            <h1>Name: {product.name}</h1>
            <h2>Price: ₹{product.price}</h2>
            <p>Description: {product.description}</p>
            <button onClick={()=>AddToCart(product)}className="bg-pink-400 rounded-full p-1 hover:bg-green-100 font-semibold">Add to Card</button>
        </div>
    );
}
 export default ProductDetails;