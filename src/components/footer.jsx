import react from 'react'
import { Link} from "react-router-dom";
function Footer(){
    return(
        <div>
        <div style={{display:"flex",gap:"10px",flexDirection:"column",background:"black",marginTop:"1px",paddingBottom:"10px", paddingTop:"30px",color:"white",textAlign:"center"}}>
            <h1>Quick Links</h1>
           <span> <Link to="/home">Home</Link></span>
            <span> <Link to="/shop">Shop</Link></span>
            <span> <Link to="/aboutus">About Us</Link></span>
             <span><Link to="contactus">Contact Us</Link></span>
        </div>
    <div style={{background:"black",paddingBottom:"10px", paddingTop:"10px"}}>
        <p  className="text-center text-white">All rights reserved by TailJewari company pvt Ltd.</p>
        <p className="text-white">Developed by @akshaykumar</p>
        </div>
</div>
        );
        }
export default Footer;