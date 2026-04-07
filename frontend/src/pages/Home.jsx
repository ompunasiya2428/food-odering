import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import CartSideBar from "../components/CartSideBar";

function Home({ cart, setCart }) {

const navigate = useNavigate();

const [foods,setFoods]=useState([]);
const [address,setAddress]=useState("");
const [isCartOpen,setIsCartOpen]=useState(false);
const [search,setSearch]=useState("");

useEffect(()=>{

const fetchFoods=async()=>{

try{

const {data}=await API.get("/food");
setFoods(data);

}catch(err){

console.error(err);

}

};

fetchFoods();

},[]);

useEffect(()=>{

const openCart=()=>{
setIsCartOpen(true);
};

window.addEventListener("openCart",openCart);

return()=>{
window.removeEventListener("openCart",openCart);
};

},[]);

const addToCart=(food)=>{

const existingItem=cart.find((item)=>item._id===food._id);

if(existingItem){

setCart(
cart.map((item)=>
item._id===food._id
? {...item,qty:item.qty+1}
: item
)
);

}else{
setCart([...cart,{...food,qty:1}]);
}

};

const totalPrice=cart.reduce(
(acc,item)=>acc+item.price*item.qty,
0
);

const placeOrder=async()=>{

if(!address){
alert("Enter delivery address 📍");
return;
}

if(cart.length===0){
alert("Cart empty ❌");
return;
}

try{

const token=localStorage.getItem("token");

const orderData={
orderItems:cart.map((item)=>({
food:item._id,
name:item.name,
qty:item.qty,
price:item.price
})),
totalPrice,
address
};

await API.post("/orders",orderData,{
headers:{ Authorization:`Bearer ${token}` }
});

alert("Order placed 🎉");

setCart([]);
setAddress("");

}catch(err){

console.error(err);
alert("Order failed");

}

};

const filteredFoods = foods.filter((food)=>
food.name.toLowerCase().includes(search.toLowerCase())
);

return(

<div style={{width:"100%"}}>

{/* 🔥 HERO SECTION START */}
<div style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
background:"#e23744",
color:"white",
padding:"50px",
flexWrap:"wrap"
}}>

<div style={{width:"50%"}}>
<h1>
Order Your Favorite <span style={{color:"white"}}>Food</span> Online
</h1>

<p>Get your favorite food delivered straight to your door.</p>

<div style={{marginTop:"20px"}}>
<input
type="text"
placeholder="Search food..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
style={{
padding:"10px",
width:"60%",
borderRadius:"5px",
border:"none"
}}
/>

<button style={{
padding:"10px 15px",
background:"#00c896",
border:"none",
color:"white",
marginLeft:"10px",
borderRadius:"5px"
}}>
Search
</button>
</div>
</div>

<div>
<img
src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
alt="food"
style={{width:"350px",borderRadius:"15px"}}
/>
</div>

</div>
{/* 🔥 HERO SECTION END */}

{/* 🔽 Existing Content */}
<div style={{padding:"40px"}}>

<h1 style={{textAlign:"center"}}>
🍔 ApnaBhoj
</h1>

<div
style={{
display:"grid",
gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",
gap:"30px",
marginTop:"40px"
}}
>

{filteredFoods.map((food)=>(

<div
className="food-card"
key={food._id}
onClick={()=>navigate(`/food/${food._id}`)}
style={{
background:"#fff",
padding:"20px",
borderRadius:"12px",
textAlign:"center",
boxShadow:"0 5px 15px rgba(0,0,0,0.1)",
cursor:"pointer",
transition:"0.3s"
}}
>

<img
src={food.image}
alt={food.name}
style={{
width:"100%",
height:"150px",
objectFit:"cover",
borderRadius:"10px"
}}
/>

<h3>{food.name}</h3>

<div style={{color:"#ffa500",fontSize:"18px"}}>
⭐ {food.rating || 4}
</div>

<p>{food.description}</p>

<h4>₹ {food.price}</h4>

<button
onClick={(e)=>{
e.stopPropagation();
addToCart(food);
}}
style={{
padding:"8px 15px",
background:"#ff5a5f",
border:"none",
color:"#fff",
borderRadius:"20px",
cursor:"pointer"
}}
>
Add to Cart
</button>

</div>

))}

</div>

</div>

<CartSideBar
cart={cart}
setCart={setCart}
totalPrice={totalPrice}
placeOrder={placeOrder}
address={address}
setAddress={setAddress}
isOpen={isCartOpen}
setIsOpen={setIsCartOpen}
/>

</div>

);

}

export default Home;