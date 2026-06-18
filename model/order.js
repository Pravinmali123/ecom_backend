const mongoose =
require("mongoose");

const data =
new mongoose.Schema(

{

user_id:{

type:
mongoose.Schema.Types.ObjectId,

ref:
"register",

required:true

},

payment_id:{
type:String
},

name:{
type:String
},

email:{
type:String
},

mo_no:{
type:String
},

address:{
type:String
},

total_price:{
type:Number
},

delivery_status:{

type:String,

default:
"Processing"

},

products:[

{

productid:String,

product_name:String,

quantity:Number,

price:Number

}

]

},

{

timestamps:true

}

);

module.exports =
mongoose.model(
"order",
data
);