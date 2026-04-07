import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import MyOrders from "./pages/MyOrders";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import FoodDetail from "./pages/FoodDetail"; // 🔥 ADD THIS

function App() {

const [cart,setCart] = useState([]);

return (

<Router>

{/* Navbar */}
<Navbar cartCount={cart.length} />

{/* Routes */}
<Routes>

<Route
path="/"
element={<Home cart={cart} setCart={setCart} />}
/>

<Route path="/login" element={<Login />} />

<Route path="/myorders" element={<MyOrders />} />

<Route path="/profile" element={<Profile />} />

<Route path="/admin" element={<Admin />} />

{/* 🔥 IMPORTANT FIX */}
<Route path="/food/:id" element={<FoodDetail />} />

</Routes>

</Router>

);

}

export default App;