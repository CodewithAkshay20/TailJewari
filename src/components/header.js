
function Header({countC})
{


    return(
        <div style={{background:'red',padding:'50px', outline:'10px', margin:'20px',justifyContent:'space-between'}}> 
      <h1 style={{background:'green', padding:'10px'}}>TailJewari</h1>
      <div style={{gap:'30px',display:'flex',background:'pink', width:'20%', height:'50px'}}>
          <span>Home</span>
           <span>Shop</span>
            <span>Cart:[{countC}]</span>
        </div>

        </div>
    ); 

}
export default Header;