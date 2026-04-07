import { useEffect,useState } from "react";
import API from "../services/api";

function MyOrders(){

const [orders,setOrders] = useState([]);
const [rating,setRating] = useState(0);
const [review,setReview] = useState("");
const [selectedOrder,setSelectedOrder] = useState(null);

useEffect(()=>{

const fetchOrders = async()=>{

try{

const {data} = await API.get("/orders/myorders");
setOrders(data);

}catch(error){
console.log("ORDER ERROR:",error);
}

};

fetchOrders();

},[]);

const submitRating = async ()=>{

try{

await API.put(`/orders/rate/${selectedOrder}`,{
rating,
review
});

alert("Rating submitted ⭐");

window.location.reload();

}catch(err){
console.log(err);
}

};

return(

<div style={{padding:"40px"}}>

<h1>📦 My Orders</h1>

{orders.length===0 ? (

<p>No orders found</p>

) : (

orders.map((order)=>(

<div
key={order._id}
style={{
border:"1px solid #ccc",
marginBottom:"20px",
padding:"10px"
}}
>

<p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>

{order.orderItems.map((item)=>(
<p key={item._id}>
{item.name} × {item.qty}
</p>
))}

<p><strong>Total:</strong> ₹ {order.totalPrice}</p>

<p><strong>Status:</strong> {order.status}</p>

{order.status==="Delivered" && order.rating===0 && (

<button
onClick={()=>setSelectedOrder(order._id)}
style={{
background:"#ff5a5f",
color:"#fff",
border:"none",
padding:"6px 10px",
borderRadius:"10px"
}}
>

⭐ Rate Order

</button>

)}

{order.rating>0 && (
<p>⭐ Rating: {order.rating}</p>
)}

</div>

))

)}

{selectedOrder && (

<div style={{marginTop:"20px"}}>

<h3>Give Rating</h3>

{[1,2,3,4,5].map((star)=>(
<span
key={star}
onClick={()=>setRating(star)}
style={{
fontSize:"28px",
cursor:"pointer",
color:star<=rating ? "#ffa500":"#ccc"
}}
>
★
</span>
))}

<br/><br/>

<textarea
placeholder="Write review"
value={review}
onChange={(e)=>setReview(e.target.value)}
/>

<br/><br/>

<button onClick={submitRating}>
Submit
</button>

</div>

)}

</div>

);

}

export default MyOrders;