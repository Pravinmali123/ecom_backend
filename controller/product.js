const product = require('../model/product')

exports.getproduct = async(req, res) =>{
    try {
           const category = req.query.category;

    let filter = {};

    // category hoy to filter
    if (category) {
      filter.category = category;
    }

        const data = await product.find(filter)
        res.status(201).json({
            status: 'success',
            message: "product is successfully",
            data: data

        })
    } catch (error) {
        res.status(404).json({
            status: "fail",
            message: error.message
        })
    }
}

exports.postproduct = async(req, res)=>{
    try {
        const data = req.body
        data.Image = req.file.filename
        const product1 = await product.create(data)
        res.status(201).json({
            status: "success",
            message: "product post successfully",
            data : product1
        })
    } catch (error) {
         res.status(404).json({
            status: "fail",
            message: error.message
        })
    }
}

 exports.editproduct = async(req, res)=>{
    try {
        const data = req.params.id
        console.log(req.body);
        
        const prosuct = await product.findByIdAndUpdate(data, req.body, {new: true})
        res.status(201).json({
            status:"success",
            message:"product edit successfully",
            data: prosuct
        })
    } catch (error) {
        console.log(error);
        
        res.status(404).json({
            status:"Fail",
            message:error.message
        }) 
    }
 }


 exports.deleteproduct = async(req, res)=>{
    try {
      const data = req.params.id
      const product2 = await product.findByIdAndDelete(data)
        res.status(201).json({
             status:"success",
             message:"product delete successfully",
             data:product2
         })
    } catch (error) {
        res.status(404).json({
             status:"Fail",
             message:error.message
         })
    }
 }



exports.searchProduct = async (req, res) => {

  try {

    const search = req.query.search;
    // console.log(search);
    console.log(req.query);
    console.log("Search =", req.query.search);

    const products = await product.find({
      product_name: {
        $regex: search,
        $options: "i"
      }
    });

    res.status(200).json({
      success: true,
      data: products
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};


exports.getsingleproduct = async (req, res) => {

   try {

      const id = req.params.id;

      const data = await product.findById(id);

      if (!data) {

         return res.status(404).json({

            status: "fail",

            message: "Product not found"

         });

      }

      res.status(200).json({

         status: "success",

         message: "Single product fetched successfully",

         data

      });

   } catch (error) {

      res.status(500).json({

         status: "fail",

         message: error.message

      });

   }
};
