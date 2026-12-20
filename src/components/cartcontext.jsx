import {createContext,useContext,useState ,useEffect } from "react";

const CartContext=createContext()
export function CartProvider({children}){

    const [cart, setCart]=useState(()=>{
        const saved=localStorage.getItem("cart");
        return saved?JSON.parse(saved):[];

    }); //ye ek thaila/tokari hai

    //1. add to cart
    const AddToCart=(product)=>{
        setCart((preCart)=>{
            const milgaya=preCart.find(item=>item.id===product.id)

            if(milgaya) {
                return preCart.map(item=>item.id===product.id?{...item,qty:item.qty+1}:item

                )
                
            }
            else{
                return [...preCart,{...product,qty:1}]
            }

        })

    }
    //2. qty badana/ ghatana
    const UpdateQty=(id, type)=>{

        setCart((preCart)=>preCart.map(item=>{
            if(item.id===id){
                if(type==="inc") return{...item,qty:item.qty+1}
                if(type==="dec") return{...item,qty:item.qty-1}

            }
            return item
        }).filter(item=>item.qty>0)
    )
}
//3.remove karna
const RemoveFromCart=(id)=>{
    setCart((preCart)=>preCart.filter(item=>item.id!==id))

}
// clearcart function
function ClearCart()
{
    setCart([]);
}
//4. total karna
const TotalPrice=cart.reduce((total,item)=>total+item.price*item.qty,0)
const TotalItems=cart.reduce((total,item)=>total+item.qty,0)
useEffect(()=>{
    localStorage.setItem("cart",JSON.stringify(cart));
},[cart]);

//return
return(
    <CartContext.Provider value={{cart,AddToCart,UpdateQty,RemoveFromCart,TotalPrice,TotalItems,ClearCart}}>
        {children}

    </CartContext.Provider>
)


}
export const useCart=()=>useContext(CartContext)

    




/*
function CartContext(){
    
    /*const AddtoCart=(product)=>{
        const alreadyhai=cart.find((item)=>item.id===product.id)
        if(alreadyhai){
            setCart(cart.map((item)=>item.id===product.id?{...item,qty:item.qty+1})):item
        }
        else
        {
            setCart([...cart,{...product,qty:1}])
        }
        cart.map(item=>(div>
            <p>{item.item}</p>
            <p>qty:{item.qty}</p>
            <p>price:{item.price*item.qty}</p>
            <button onClick={()=>RemoveCart(item.id)}>RemoveItem</button>
            const total=cart.reduce((sum,item)=>sum+item.price*item.qty,0)
            </div))

    }
    return <h1> this is CartContext page</h1>

}
 export default CartContext;
 <div className="bg-pink-900 flex gap-6" > 


*/