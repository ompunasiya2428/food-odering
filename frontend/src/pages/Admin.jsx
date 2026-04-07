import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Admin(){

const navigate = useNavigate();

const [foods,setFoods] = useState([]);

const [name,setName] = useState("");
const [description,setDescription] = useState("");
const [price,setPrice] = useState("");
const [image,setImage] = useState("");

/* ✅ ADMIN PROTECTION */

useEffect(()=>{

const user = JSON.parse(localStorage.getItem("user"));

if(!user || user.role !== "admin"){
navigate("/");
}

},[]);

useEffect(()=>{

const fetchFoods = async()=>{

try{

const {data} = await API.get("/food");
setFoods(data);

}catch(err){
console.log(err);
}

};

fetchFoods();

},[]);

const addFood = async()=>{

await API.post("/food",{
name,
description,
price,
image,
category:"Fast Food"
});

alert("Food Added");

};

const deleteFood = async(id)=>{

await API.delete(`/food/${id}`);

alert("Food Deleted");

};

return(

<div style={{padding:"40px"}}>

<h1>👑 Admin Panel</h1>

<input placeholder="Name" onChange={(e)=>setName(e.target.value)} />
<input placeholder="Description" onChange={(e)=>setDescription(e.target.value)} />
<input placeholder="Price" onChange={(e)=>setPrice(e.target.value)} />
<input placeholder="Image URL" onChange={(e)=>setImage(e.target.value)} />

<button onClick={addFood}>Add Food</button>

<hr/>

{foods.map((food)=>(

<div key={food._id}>

<h3>{food.name}</h3>

<img
src={food.image}
alt={food.name}
style={{width:"100px"}}
/>

<button onClick={()=>deleteFood(food._id)}>
Delete
</button>

</div>

))}

</div>

);

}

export default Admin;