import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const navigate = useNavigate();

const handleLogin = async(e)=>{
e.preventDefault();

try{

const {data} = await API.post("/users/login",{email,password});

localStorage.setItem("token",data.token);

/* ✅ USER SAVE */
localStorage.setItem("user",JSON.stringify(data));

navigate("/");
window.location.reload();

}catch(err){

console.log(err);
alert("Invalid Credentials ❌");

}

};

return(

<div style={styles.container}>

<div style={styles.card}>

<h2 style={{marginBottom:"20px"}}>
🍔 Welcome Back
</h2>

<form onSubmit={handleLogin} style={{width:"100%"}}>

<input
type="email"
placeholder="Enter Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
style={styles.input}
required
/>

<input
type="password"
placeholder="Enter Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
style={styles.input}
required
/>

<button type="submit" style={styles.button}>
Login
</button>

</form>

</div>

</div>

);

}

const styles={
container:{
height:"100vh",
display:"flex",
justifyContent:"center",
alignItems:"center",
background:"linear-gradient(135deg,#1e3c72,#2a5298)"
},
card:{
background:"rgba(255,255,255,0.1)",
backdropFilter:"blur(10px)",
padding:"40px",
borderRadius:"15px",
color:"white",
width:"350px",
textAlign:"center",
boxShadow:"0 10px 30px rgba(0,0,0,0.3)"
},
input:{
width:"100%",
padding:"12px",
marginBottom:"15px",
borderRadius:"8px",
border:"none",
outline:"none"
},
button:{
width:"100%",
padding:"12px",
borderRadius:"8px",
border:"none",
backgroundColor:"#ff6b6b",
color:"white",
cursor:"pointer",
fontWeight:"bold"
}
};

export default Login;