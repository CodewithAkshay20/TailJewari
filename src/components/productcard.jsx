import react from 'react'
import {useContext  } from 'react';
import { products } from '../data/products';
import { Link } from 'react-router-dom';
import {  useWishlist} from './wishlistcontext';
const ProductCard=({id,name,price,image})=>{
        const{Wishlist,toggleWishlist}=useWishlist();
        const isLiked=Wishlist.find((item)=>item.id===id);

 return(<div style={{background:"white",borderRadius:"12px",padding:"10px",width:"100%",maxWidth:"100%",
 boxSizing:"border-box",boxShadow:"0 2px 8px rgb(0,0,0,.1)"}}>

        <div className="bg-black-400">
        <img src={image}
         alt={name}
         style={{width:"100%",height:"180px",objectFit:"cover",borderRadius:"10px"}} />
        </div>
        <h3 className="bg-blue-500" textAlign="center">{name}</h3>
        <p className="bg=black-900">₹{price}</p>
        <div style={{display:"flex",gap:"10px",
                 justifyContent:"center",flexDirection:"row"}}>
        <button onClick={()=>toggleWishlist({id,name,price,image})}>{isLiked?"liked":"disliked"}</button>

        <Link to={`/product/${id}`}>
         <button style={{background:"white",borderRadius:"50px",padding:"5px", border:"1px solid #ccc"}}>Product dekho</button>
        </Link>
        </div>
        </div>);}
export default ProductCard;