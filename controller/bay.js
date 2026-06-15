const bay = require('../model/bay')

exports.getbay = async(req, res)=>{
    try {
        const data = await bay.find()
    res.status(201).json({
        status:"success",
        message:"bay data successfully",
        data: data
    })
    } catch (error) {
        res.status(404).json({
            status:"fail",
            message: error.message
        })
        
    }
}
exports.postbay = async(req, res)=>{
    try {
        const data = req.body
        
        // data.Image = req.file.filename
        const bay1 = await bay.create(data)
        res.status(201).json({
            status:"success",
            message:"bay post successfully",
            data:bay1
        })
    } catch (error) {
        res.status(404).json({
            status:"Fail",
            message:error.message
        })
    }
}
exports.deletebay = async(req, res)=>{
   try {
     const data = req.params.id
     console.log("deletedata==>",data);
     
     const delbay = await bay.findByIdAndDelete(data)
     console.log(delbay)
       res.status(201).json({
            status:"success",
            message:"bay delete successfully",
            data:delbay
        })
   } catch (error) {
       res.status(404).json({
            status:"Fail",
            message:error.message
        })
   }
}
