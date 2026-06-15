const mongoose = require("mongoose")
const product = new mongoose.Schema({
    product_name:String,
    price:Number,
    category:String,
    stock:Number,
    Image:String,
    rating:String,
    description:String
})
module.exports = mongoose.model("product", product)