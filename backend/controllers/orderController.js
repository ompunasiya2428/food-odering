const Order = require("../models/Order");

// 🛒 Create Order
exports.createOrder = async (req,res)=>{
try{

const {orderItems,totalPrice,address} = req.body;

if(!orderItems || orderItems.length===0){
return res.status(400).json({message:"No order items"});
}

if(!address){
return res.status(400).json({message:"Delivery address required"});
}

const order = await Order.create({
user:req.user._id,
orderItems,
totalPrice,
address
});

res.status(201).json(order);

}catch(error){
res.status(500).json({message:error.message});
}
};

// 👤 Get My Orders
exports.getMyOrders = async (req,res)=>{
try{

const orders = await Order.find({
user:req.user._id
}).populate("orderItems.food");

res.status(200).json(orders);

}catch(error){
res.status(500).json({message:error.message});
}
};

// ⭐ Rate Order
exports.rateOrder = async (req,res)=>{

try{

const {rating,review} = req.body;

const order = await Order.findById(req.params.id);

if(!order){
return res.status(404).json({message:"Order not found"});
}

order.rating = rating;
order.review = review;

await order.save();

res.status(200).json({message:"Rating submitted"});

}catch(error){
res.status(500).json({message:error.message});
}

};

// 👑 Admin: Get All Orders
exports.getAllOrders = async (req,res)=>{
try{

const orders = await Order.find().populate("user","name email");

res.status(200).json(orders);

}catch(error){
res.status(500).json({message:error.message});
}
};

// 🔄 Update Order Status
exports.updateOrderStatus = async (req,res)=>{
try{

const order = await Order.findById(req.params.id);

if(!order){
return res.status(404).json({message:"Order not found"});
}

order.status = req.body.status || order.status;

const updatedOrder = await order.save();

res.status(200).json(updatedOrder);

}catch(error){
res.status(500).json({message:error.message});
}
};