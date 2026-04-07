const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
{
name:{
type:String,
required:true
},
description:{
type:String,
required:true
},
price:{
type:Number,
required:true
},
category:{
type:String,
required:true
},
image:{
type:String,
default:""
},

rating:{
type:Number,
default:0
},

numReviews:{
type:Number,
default:0
},

isAvailable:{
type:Boolean,
default:true
}

},
{ timestamps:true }
);

module.exports = mongoose.model("Food", foodSchema);