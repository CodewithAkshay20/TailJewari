import { useState } from "react";
import { useNavigate ,Link} from "react-router-dom";

function SignUp(){

    const [Name,setName]=useState("");
    const [Email,setEmail]=useState("");
    const [Password,setPassword]=useState("");
    const navigate=useNavigate("");

    const handleSignUp=(e)=>{
        e.preventDefault();

         if(Name===""||Email===""||Password===""){
        alert("Pahle ye sare fill karo");
    return;

    }
    const OldUsers=JSON.parse(localStorage.getItem("users"))||[]; //purane users nikalo

    const alreadyExistEmail=OldUsers.find((u)=>u.Email===Email); //check karo ,pahle se email hai ya nahi.
    if(alreadyExistEmail){
        alert("ye email pahle se hai,Loin karo");
        navigate("/login");
        return;
    }
    //new use jodo
    const newUser={Name,Email,Password};
OldUsers.push(newUser);
localStorage.setItem("users",JSON.stringify(OldUsers));
alert("Sign Up ho gaya hai, Ab login karo");
navigate("/login");
}


    return(
        <div style={{maxWidth:"250px"}}>
            <h1>Sign Up</h1>
            <form onSubmit={handleSignUp} style={{ display:"flex",gap:"10px", flexDirection:"column"}}>
                <input type="text" placeholder="name" value={Name} onChange={(e)=>setName(e.target.value)}
                 style={{padding:"10px",borderRadius:"10px",border:"1px solid #DDD"}} />
                <input type="email" placeholder="emal" value={Email} onChange={(e)=>setEmail(e.target.value)} style={{padding:"10px",
                    borderRadius:"10px",border:"1px solid #DDD"}} />
                <input type="password" placeholder="password" value={Password} onChange={(e)=>setPassword(e.target.value)}style={{padding:"10px",
                    borderRadius:"10px",border:"1px solid #DDD"}} />
                <button type="submit" style={{fontWeight:"bold", background:"blue", borderRadius:"50px"}}>Sign Up</button>

            </form>
            <p><b>Pehle se Account hai?</b><Link to="login"> <b>Login karo</b></Link></p>
        </div>
    );
   
    
}
export default SignUp;