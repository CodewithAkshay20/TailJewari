
function FilterBar({Search,setSearch,Category, setCategory,MaxPrice,setMaxPrice})
{
    return(
        <div style={{background:"white", padding:"15px",margin:"10px", 
        borderRadius:"30px",
        gap:"10px",maxWidth:"10%",
        textAlign:"center",justifyContent:"center",
         alignItems:"center"}}>
            <h1><b>Filters</b></h1>
         <select value={Category} onChange={(e)=>setCategory(e.target.value)} style={{border:"1px solid #ccc", 
                borderRadius:"50px",outline:"none", width:"68%",
                fontSize:"15px"}}>
                 <option value="All">All</option>
                <option value="Jhumka">Jhumka</option>
                <option value="Nose Pin">Nose Pin</option>
                <option value="Ring">Ring</option>
                <option value="Ear Ring">Ear Ring</option>
                 <option value="Mangalsutra">Mangalsutra</option>
             </select>
            <div>
                <span>Price: ₹<b>{MaxPrice}</b> Max</span>
                <input type="range" min={100} max={1000} onChange={(e)=>setMaxPrice(e.target.value)}
                style={{width:"95%"}}
                />
            </div>
 
        </div>
    );

}
 export default FilterBar;