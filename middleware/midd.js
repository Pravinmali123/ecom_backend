const jwt = require("jsonwebtoken");

exports.authCheck = async (
req,
res,
next
)=>{

try{

const token =
req.headers.authorization;

if(!token){

throw new Error(
"Please Login"
);

}

const tokenVerify =
jwt.verify(
token,
"point"
);

req.user =
tokenVerify;

next();

}

catch(error){

res.status(401)
.json({

status:"Fail",

message:
error.message

});

}

};