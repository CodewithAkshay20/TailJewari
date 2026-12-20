import { useState } from "react";
import {useCart} from './cartcontext'
import { useNavigate } from "react-router-dom";

function CheckOut(){
    const {cart,TotalPrice,ClearCart}=useCart();
    const navigate=useNavigate();
    const [Ordered,setOrdered]=useState(false);
    const [PaymentId,setPaymentId]=useState("");
    const [PaidAmount,setPaidAmount]=useState("");
    const [Form, SetForm]=useState({Name:"",Phone:"",Address:""});

    if(Ordered){

    return(
        <div style={{textAlign:"center", padding:"30px", margin:"30px auto", background:"white", maxWidth:"400px", borderRadius:"12px"}}>
            <h1>Order placed!</h1>
            <p>Thank you {Form.Name} ji , Aapka order confirmed ho gaya hai</p>
            <p>Amount Paid: <b>₹{PaidAmount}</b></p>
            <p>Payment Id: <b>{PaymentId}</b></p>
            <p>Delivery: 24 hours me</p>
            <button onClick={()=>navigate("/")} style={{background:"blue",borderRadius:"50px", padding:"5px",margin:"5px"}}>Continue Shopping</button>

        </div>

    );
}

const LoadRazorPay=()=>{
    return new Promise((resolve)=>{
        const script=document.createElement("script");
        script.src="https://checkout.razorpay.com/v1/checkout.js";
        script.onload=()=>resolve(true);
        script.onerror=()=>resolve(false);
        document.body.appendChild(script); });
}
const HandleOrder= async(e)=>{
    e.preventDefault();
    if(!Form.Name||!Form.Phone||!Form.Address){
        alert("pehle poora form bharo!");
        return;
    }
    const loaded=await LoadRazorPay();
    if(!loaded)
    {
        alert(" internet problem hai");
        return;
    }
    if(!window.Razorpay){
        alert("thoda, ruko, Razorpay load raha hai , 2 sec baad fir se pay dabao")
        return;
    }

const options={
    key:"rzp_test_U8zmDggSoEbXtM",
    amount:TotalPrice*100,
    currency:"INR",
    name:"Tailjeweri",
    description:"earing order",
    handler:function(response){
        setPaymentId(response.razorpay_payment_id);
        setPaidAmount(TotalPrice);
        setOrdered(true);
        ClearCart();
    }

};
const rzp=new window.Razorpay(options);
rzp.open();
}

return(
    <div>
    <h1>Checkout</h1>
    <p>Total pay karna hai: <b>₹{TotalPrice}</b>({cart.length} items)</p>
    <form onSubmit={HandleOrder}>
        <div style={{gap:"15px", flexDirection:"column", display:"flex"}}>
        <div> <input type="text"required placeholder="Full Name" value={Form.Name} onChange={(e)=>SetForm({...Form,Name:e.target.value})} /></div>
        <div> <input required placeholder="Phone Number" value={Form.Phone} onChange={(e)=>SetForm({...Form,Phone:e.target.value})} /> <br /></div>
         <div><textarea required placeholder="Address" value={Form.Address} onChange={(e)=>SetForm({...Form,Address:e.target.value})}  /> </div>
        </div>
        
         <p>Payment: <b>Cash on delivery(COD)-No</b></p>
         <button style={{background:"blue",borderRadius:"50px", padding:"5px",margin:"5px"}}>Place Order-₹{TotalPrice}</button>
        
    </form>
    </div>
);


}

export default CheckOut;