const order =
require("../model/order");

exports.getorder =
async(req,res)=>{

try{

const search =
req.query.search
|| "";

let query = {

user_id:
req.user.id

};

if(search){

query = {

user_id:
req.user.id,

$or:[

{

payment_id:{

$regex:
search,

$options:
"i"

}

},

{

name:{

$regex:
search,

$options:
"i"

}

},

{

email:{

$regex:
search,

$options:
"i"

}

},

{

"products.product_name":{

$regex:
search,

$options:
"i"

}

}

]

};

}

const data =
await order.find(
query
);

res.status(200)
.json({

status:
"success",

data

});

}

catch(error){

res.status(500)
.json({

message:
error.message

});

}

};

exports.postorder =
async(req,res)=>{

try{

const data =
await order.create({

...req.body,

user_id:
req.user.id

});

res.status(201)
.json({

status:
"success",

data

});

}

catch(error){

res.status(500)
.json({

message:
error.message

});

}

};

exports.deleteorder =
async(req,res)=>{

try{

const data =
await order.findOneAndDelete(

{

_id:
req.params.id,

user_id:
req.user.id

}

);

res.status(200)
.json({

status:
"success",

data

});

}

catch(error){

res.status(500)
.json({

message:
error.message

});

}

};

exports.editorder =
async(req,res)=>{

try{

const data =
await order.findOneAndUpdate(

{

_id:
req.params.id,

user_id:
req.user.id

},

req.body,

{

new:true

}

);

res.status(200)
.json({

status:
"success",

data

});

}

catch(error){

res.status(500)
.json({

message:
error.message

});

}

};