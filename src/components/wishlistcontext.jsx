import { createContext, useContext, useState,useEffect } from "react";

const WishlistContext=createContext();


 export function WishlistProvider({children}){
    const [Wishlist, setWishlist]=useState(()=>{

        const saved=localStorage.getItem("Wishlist"); 
        return saved?JSON.parse(saved):[];
            
        })
    const toggleWishlist=(product)=>{
        const exists=Wishlist.find((item)=>item.id===product.id)
        if(exists)
        {
            setWishlist(Wishlist.filter((item)=>item.id!==product.id));
        }
        else{
            setWishlist([...Wishlist,product]);
        }

    }

    useEffect(()=>{
        localStorage.setItem("Wishlist",JSON.stringify(Wishlist));
    },[Wishlist]);

    return(
        <WishlistContext.Provider value={{Wishlist,toggleWishlist}}>
            {
                children
            }

        </WishlistContext.Provider>
    );

}
export function useWishlist(){
    return useContext(WishlistContext);
}