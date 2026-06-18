const mongoose = require("mongoose")

const newcart = new mongoose.Schema({

  user_id:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"register",
    required:true
  },

  productid:String,

  product_name:String,

  price:Number,

  Image:String,

  description:String,

  quantity:{
    type:Number,
    default:1
  }

})

module.exports =
mongoose.model("cart",newcart)