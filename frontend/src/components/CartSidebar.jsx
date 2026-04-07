import React from "react";

function CartSidebar({
cart,
setCart,
totalPrice,
placeOrder,
address,
setAddress,
isOpen,
setIsOpen,
}){

const increaseQty=(item)=>{

setCart(

cart.map((food)=>

food._id===item._id
? {...food,qty:food.qty+1}
: food

)

);

};

const decreaseQty=(item)=>{

setCart(

cart
.map((food)=>

food._id===item._id
? {...food,qty:food.qty-1}
: food

)
.filter((food)=>food.qty>0)

);

};

const removeItem=(item)=>{

setCart(cart.filter((food)=>food._id!==item._id));

};

return(

<div style={{

position:"fixed",
right:isOpen?"0":"-400px",
top:"0",
width:"350px",
height:"100vh",
background:"#fff",
boxShadow:"-5px 0 20px rgba(0,0,0,0.2)",
padding:"20px",
transition:"0.3s",
zIndex:1000,
overflowY:"auto"

}}>

<h2>🛒 Your Cart</h2>

{cart.length===0?

<p>Cart empty</p>

:

<>

{cart.map((item)=>(

<div key={item._id} style={{marginBottom:"15px"}}>

<strong>{item.name}</strong>

<p>₹ {item.price}</p>

<div style={{display:"flex",gap:"10px"}}>

<button onClick={()=>decreaseQty(item)}>−</button>

<span>{item.qty}</span>

<button onClick={()=>increaseQty(item)}>+</button>

<button
onClick={()=>removeItem(item)}
style={{
background:"red",
color:"#fff",
border:"none",
padding:"4px 8px",
borderRadius:"5px"
}}
>

Remove

</button>

</div>

</div>

))}

<h3>Total ₹ {totalPrice}</h3>

<input
type="text"
placeholder="Enter delivery address"
value={address}
onChange={(e)=>setAddress(e.target.value)}
style={{
width:"100%",
padding:"8px",
marginTop:"10px"
}}
/>

<button
onClick={placeOrder}
style={{
marginTop:"10px",
width:"100%",
padding:"10px",
background:"green",
color:"#fff",
border:"none"
}}
>

Place Order

</button>

</>

}

<button
onClick={()=>setIsOpen(false)}
style={{
marginTop:"20px",
width:"100%"
}}
>

Close

</button>

</div>

);

}

export default CartSidebar;