import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

function FoodDetail(){

const { id } = useParams();
const [food,setFood] = useState(null);

useEffect(()=>{

const fetchFood = async()=>{

try{

const {data} = await API.get(`/food/${id}`);
setFood(data);

}catch(err){

console.error(err);

}

};

fetchFood();

},[id]);

if(!food){
return <h2 style={{textAlign:"center"}}>Loading...</h2>;
}

return(

<div style={{padding:"40px",textAlign:"center"}}>

<h1>{food.name}</h1>

<img
src={food.image}
alt={food.name}
style={{
width:"300px",
borderRadius:"10px"
}}
/>

<p style={{marginTop:"20px"}}>
{food.description}
</p>

<h3>Price: ₹ {food.price}</h3>

</div>

);

}

export default FoodDetail;