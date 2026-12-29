import FilterBar from './filterbar';
import ProductCard from "./productcard";
import { products } from "../data/products";

import { isEditable } from "@testing-library/user-event/dist/utils";
import { Link } from 'react-router-dom';

function Home({Search,setSearch,Category,setCategory,MaxPrice,setMaxPrice})
{
    const FilterProduct=products.filter((item)=>{
        const MatchSearch=item.name.toLowerCase().includes(Search.toLowerCase());
        const MatchCategory=Category==="All" || item.category===Category;
        const MatchPrice=item.price<=MaxPrice;
        return MatchSearch && MatchCategory && MatchPrice;
      });

    return(
       <div style={{display:"flex", flexWrap:"wrap",gap:"15px", padding:"10px"
       }}>
      <FilterBar 
        Search={Search} setSearch={setSearch}
        Category={Category} setCategory={setCategory}
        MaxPrice={MaxPrice}setMaxPrice={setMaxPrice}
        />
      <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:"15px",padding:"10px"}}>
        {
            FilterProduct.map((item)=>(<ProductCard key={item.id} id={item.id} name={item.name} price={item.price} image={item.image} />))
        }
      </div>
        {FilterProduct.length===0 && <p>koi product nahi mili</p>}
        </div>
  
    );

}
export default Home;
