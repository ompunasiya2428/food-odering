const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
{
user:{
type:mongoose.Schema.Types.ObjectId,
ref:"User",
required:true
},

orderItems:[
{
food:{
type:mongoose.Schema.Types.ObjectId,
ref:"Food",
required:true
},
name:String,
qty:Number,
price:Number
}
],

totalPrice:{
type:Number,
required:true
},

address:{
type:String,
required:true
},

status:{
type:String,
enum:["Pending","Preparing","Delivered"],
default:"Pending"
},

rating:{
type:Number,
default:0
},

review:{
type:String,
default:""
}

},
{timestamps:true}
);

module.exports = mongoose.model("Order",orderSchema);