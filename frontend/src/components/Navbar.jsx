import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar({ cartCount }) {

const navigate = useNavigate();

const token = localStorage.getItem("token");
const isLoggedIn = !!token;

/* ✅ USER DATA */
const user = JSON.parse(localStorage.getItem("user"));

const [darkMode,setDarkMode] = useState(
localStorage.getItem("theme") === "dark"
);

useEffect(()=>{

if(darkMode){
document.body.classList.add("dark-mode");
localStorage.setItem("theme","dark");
}else{
document.body.classList.remove("dark-mode");
localStorage.setItem("theme","light");
}

},[darkMode]);

const handleLogout = () => {

localStorage.removeItem("token");
localStorage.removeItem("user");

navigate("/login");
window.location.reload();

};

const openCart = () => {
window.dispatchEvent(new Event("openCart"));
};

return (

<nav style={styles.navbar}>

<div style={styles.left}>

<Link to="/" style={styles.logo}>
🍔 ApnaBhoj
</Link>

</div>

<div style={styles.links}>

<Link to="/" style={styles.link}>
Home
</Link>

{/* MY ORDERS */}
{isLoggedIn && (
<Link to="/myorders" style={styles.link}>
My Orders
</Link>
)}

{/* PROFILE */}
{isLoggedIn && (
<Link to="/profile" style={styles.link}>
Profile
</Link>
)}

{/* ✅ ADMIN PANEL (ONLY ADMIN SEE) */}
{user?.role === "admin" && (
<Link to="/admin" style={styles.link}>
Admin
</Link>
)}

{/* CART */}
<div style={styles.cart} onClick={openCart}>
🛒
<span style={styles.cartCount}>
{cartCount || 0}
</span>
</div>

{/* DARK MODE */}
<button
onClick={()=>setDarkMode(!darkMode)}
style={styles.darkBtn}
>
{darkMode ? "☀️" : "🌙"}
</button>

{/* LOGIN / LOGOUT */}

{!isLoggedIn ? (

<Link to="/login" style={styles.loginBtn}>
Login
</Link>

) : (

<button onClick={handleLogout} style={styles.logoutBtn}>
Logout
</button>

)}

</div>

</nav>

);

}

const styles = {

navbar:{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
padding:"15px 40px",
background:"#e23744",
color:"#fff",
position:"sticky",
top:0,
width:"100%",
zIndex:1000
},

left:{
display:"flex",
alignItems:"center",
gap:"20px"
},

logo:{
fontSize:"26px",
fontWeight:"bold",
textDecoration:"none",
color:"#fff"
},

links:{
display:"flex",
alignItems:"center",
gap:"20px"
},

link:{
color:"#fff",
textDecoration:"none",
fontWeight:"bold"
},

cart:{
position:"relative",
fontSize:"22px",
cursor:"pointer"
},

cartCount:{
position:"absolute",
top:"-8px",
right:"-10px",
background:"#000",
color:"#fff",
borderRadius:"50%",
padding:"2px 6px",
fontSize:"12px"
},

darkBtn:{
background:"#000",
color:"#fff",
border:"none",
padding:"6px 10px",
borderRadius:"50%",
cursor:"pointer"
},

loginBtn:{
background:"#fff",
color:"#ff5a5f",
padding:"6px 14px",
borderRadius:"20px",
textDecoration:"none",
fontWeight:"bold"
},

logoutBtn:{
background:"#000",
border:"none",
color:"#fff",
padding:"6px 14px",
borderRadius:"20px",
cursor:"pointer"
}

};

export default Navbar;