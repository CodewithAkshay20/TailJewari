import { Link, useNavigate } from "react-router-dom";
import { useCart } from "./cartcontext";
import {  useWishlist} from './wishlistcontext';
function NavBar({Search,setSearch})
{
  const {Wishlist}=useWishlist();
  const {cart}=useCart();
  const currentUsers=JSON.parse(localStorage.getItem("currentUsers"));
  const navigate=useNavigate();
  const HandleLogout=()=>{
    localStorage.removeItem("currentUsers");
    alert("Logout ho gaya hai!");
    navigate("/login");shadow
  }
    return(
          <nav className="flex flex-wrap justify-between items-center px-8 md:px-16 py-6 bg-white -sm sticky top-0 z-50 font-bold gap-2">
            <h1 className="bg-blue-900 px-12 py-4 text-2xl font-bold tracking-widest">TailJewari</h1>
            <div className="hidden md:flex text-black-900 font-bold gap-24 px-6 py-6">
             <span><Link to="/home"><button>Home</button></Link></span>
             <span>Collection</span>
              <span> <input type="text" placeholder="search product" value={Search} onChange={(e)=>setSearch(e.target.value)}
            
            style={{padding:"8px 12px",width:"68%", borderRadius:"50px", border:"2px solid green",outline:"none",fontSize:"15px"}}
            />
</span>
</div>
           {!currentUsers &&(<Link to="/signup">
            <button>Sign Up</button>
            </Link>)} 

            {currentUsers ? (
              <>
            <span style={{fontWeight:"bold"}}>Hi,{currentUsers.Name.split(" ")[0]+" "+"Ji"}</span>
            <button onClick={HandleLogout}>Logout</button>
            </>
          ):(<Link to="/login">Login</Link>)
            }

          <Link to="/wishlistpage">
          <button> Wishlist({Wishlist.length})</button>
          </Link>
            <Link to="/cart"> 
             <button className="bg-green-500 px-6 py-2 text-2xl font-bold tracking-widest">
              <a href="/cart">Cart({cart.length})</a></button>
            </Link>
           
        </nav>
    );
}
export default NavBar;