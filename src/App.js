import react from 'react';
import {useState}from 'react';
import ProductCard from './components/productcard';
import HeroSection from './components/herosection';
import Footer from './components/footer';
import {CartProvider} from './components/cartcontext';
import{WishlistProvider} from './components/wishlistcontext';
import {products} from './data/products';
import {route, routes} from 'react-router-dom';
import NavBar from './components/navbar';
import CartPage from './components/cartpage';
import WishlistPage from './components/wishlistpage'
import {Routes,Route } from 'react-router-dom';
import CheckOut from './components/checkout';
import Home from './components/home';
import SignUp from './components/signup';
import Login from './components/login';
import ProductDetails from './components/productdetails';
 function App()

  {
    const[Search,setSearch]=useState("");
    const [Category, setCategory]=useState("All");
    const [MaxPrice,setMaxPrice]=useState(1000);
  return(<CartProvider>
    <WishlistProvider>
<div className="bg-green-900"> 
<NavBar Search={Search} setSearch={setSearch} />
 <Routes>
  <Route path="/" element={<Home Search={Search} setSearch={setSearch}Category={Category}setCategory={setCategory}
MaxPrice={MaxPrice}setMaxPrice={setMaxPrice} />} />
<Route path="/home" element={<Home Search={Search} setSearch={setSearch}Category={Category}setCategory={setCategory}
MaxPrice={MaxPrice}setMaxPrice={setMaxPrice} />} />
  <Route path="/cart" element={<CartPage />} />
  <Route path="/checkout" element={<CheckOut />} />
  <Route path="/signup" element={<SignUp />} />
  <Route path="/login" element={<Login />} />
  <Route path="/wishlistpage" element={<WishlistPage />} />
  <Route path="/product/:id" element={<ProductDetails />} />

 </Routes>
</div>
<div>
<Footer />
</div>
</WishlistProvider>
</CartProvider>)}
 export default App;