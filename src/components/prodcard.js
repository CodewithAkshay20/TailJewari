function Product(props){
    return(
        <div style={{border:'10px solid rgba(10, 184, 19, 0.94)', padding:'10px', borderRadius:'15px', width:'200px', margin:'10px'}}>
            <div style={{height:'100px',background:'yellow',borderRadius:'8px', padding:'15px', textAlign:'center'}}>photo</div>
            
            <h1>{props.name}</h1>
            <p>Rs-{props.price}</p>
            <button  onClick={()=>props.onAdd({name:props.name, price:props.price})}
            style={{background:'black',borderRadius:'5px',color:'green'}}>
            Add to Card</button>

        </div>
    );

}
export default Product;