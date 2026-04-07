import { useEffect, useState } from "react";
import API from "../services/api";

function Profile(){

const [user,setUser] = useState(null);

useEffect(()=>{

const fetchUser = async ()=>{

try{

const {data} = await API.get("/users/profile");

setUser(data);

}catch(err){
console.log(err);
}

};

fetchUser();

},[]);

if(!user){
return <h2 style={{textAlign:"center"}}>Loading...</h2>;
}

return(

<div style={{padding:"40px"}}>

<h1>👤 My Profile</h1>

<div style={{
marginTop:"20px",
padding:"20px",
border:"1px solid #ccc",
borderRadius:"10px",
width:"300px"
}}>

<p><strong>Name:</strong> {user.name}</p>
<p><strong>Email:</strong> {user.email}</p>

</div>

</div>

);

}

export default Profile;