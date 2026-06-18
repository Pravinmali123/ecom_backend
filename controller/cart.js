const cart = require("../model/cart");

exports.getCart = async (req, res) => {
  try {

    const data = await cart.find({
      user_id: req.user.id
    });

    res.status(200).json({
      status: "success",
      data
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

exports.postcart = async (req, res) => {
  console.log(req.user);
  try {

    const data = await cart.create({

      ...req.body,

      user_id: req.user.id

    });

    res.status(201).json({
      status: "success",
      message: "cart post successfully",
      data

    });

  } catch (error) {

    res.status(404).json({
      status: "Fail",
      message: error.message
    });

  }
};

exports.deletecart = async (req, res) => {

  try {

    const delcart =
    await cart.findOneAndDelete({

      _id:req.params.id,

      user_id:req.user.id

    });

    res.status(200).json({

      status:"success",

      data:delcart

    });

  }

  catch(error){

    res.status(404).json({

      message:error.message

    });

  }

};

exports.updatecart = async (req, res) => {

try{

const updated =
await cart.findOneAndUpdate(

{

_id:req.params.id,

user_id:req.user.id

},

{

quantity:req.body.quantity

},

{

new:true

}

);

res.status(200).json({

status:"success",

data:updated

});

}

catch(error){

res.status(404).json({

message:error.message

});

}

};