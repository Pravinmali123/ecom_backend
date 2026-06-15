const cart = require('../model/cart')

exports.getcart = async(req, res)=>{
    try {
        const data = await cart.find()
    res.status(201).json({
        status:"success",
        message:"cart data successfully",
        data: data
    })
    } catch (error) {
        res.status(404).json({
            status:"fail",
            message: error.message
        })
        
    }
}
exports.postcart = async(req, res)=>{
    try {
        const data = req.body
        
        // data.Image = req.file.filename
        const cart1 = await cart.create(data)
        res.status(201).json({
            status:"success",
            message:"cart post successfully",
            data:cart1
        })
    } catch (error) {
        res.status(404).json({
            status:"Fail",
            message:error.message
        })
    }
}
exports.deletecart = async(req, res)=>{
   try {
     const data = req.params.id
     console.log("deletedata==>",data);
     
     const delcart = await cart.findByIdAndDelete(data)
     console.log(delcart)
       res.status(201).json({
            status:"success",
            message:"cart delete successfully",
            data:delcart
        })
   } catch (error) {
       res.status(404).json({
            status:"Fail",
            message:error.message
        })
   }
}
exports.updatecart = async (req, res) => {
  try {
    const id = req.params.id;

    const { quantity } = req.body;

    const updatedCart = await cart.findByIdAndUpdate(
      id,
      { quantity },
      { new: true }
    );

    res.status(200).json({
      status: "success",
      message: "quantity updated successfully",
      data: updatedCart,
    });
  } catch (error) {
    res.status(404).json({
      status: "fail",
      message: error.message,
    });
  }
};


