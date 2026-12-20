import Product from './productcard';

function ProductList({onAdd}){
    return(
        <div style={{display:'flex',gap:'20px', padding:'20px'}}>

            <Product name="Gold Necklace" price="1500/-" onAdd={onAdd} />
             <Product name="Silver Jhumka" price="1000/-" onAdd={onAdd} />
              <Product name="Nosepin" price="500/-" onAdd={onAdd} />
               <Product name="Necklace" price="2000/-"  onAdd={onAdd} />
                <Product name="Gold Ring" price="2500/-" onAdd={onAdd}  />

        </div>
    );
}
export default ProductList;