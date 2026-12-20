import { useState } from "react";
import { useNavigate ,Link} from "react-router-dom";

function Login(){
    const [Email,setEmail]=useState("");
    const [Password,setPassword]=useState("");
    const navigate=useNavigate();

     const HandleLogin=(e)=>{
        e.preventDefault();
        console.log("button dabaya hai emai hai:",Email);
        
    
        const OldUser=JSON.parse(localStorage.getItem("users"))||[];
        const foundUser=OldUser.find((u)=>u.Email===Email&& u.Password===Password);
        if(foundUser)
        {
        alert("Login ho gaya hai! Welcome"+" " +foundUser.Name+" " +"Ji");
        localStorage.setItem("currentUsers",JSON.stringify(foundUser));
        navigate("/");
        }
        else{
            alert("galat Email ya password hai,pehle sign up karo!");
        }

     }
     return(
        <div style={{maxWidth:"250px"}}>
            <h1 style={{textAlign:"center",fontSize:"30px"}}>Login</h1>
            <form onSubmit={HandleLogin} style={{ display:"flex", gap:"10px", flexDirection:"column"}}>
                <input type="email" placeholder="email" value={Email}  onChange={(e)=>setEmail(e.target.value)} style={{padding:"10px",borderRadius:"50px",
                    border:"1px solid #dff", color:"black"}} />
                <input type="password" placeholder="password" value={Password} onChange={(e)=>setPassword(e.target.value)} style={{padding:"10px",borderRadius:"50px",
                    border:"1px solid #dff"}} />
                <button type="submit" style={{background:"blue",borderRadius:"50px"}}>Login</button>
            </form>
            <span><p>Account nahi hai, <Link to="/signup"><b>Sign up karo</b></Link></p></span>

        </div>
     );

    
}
export default Login;
