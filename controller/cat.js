const cate = require('../model/cat')

 exports.getcategary = async(req, res)=>{
    try {
        const catee = await cate.find()
        res.status(201).json({
            status:"success",
            message:"categary get successfully",
            data:catee
        })
    } catch (error) {
        res.status(404).json({
            status:"Fail",
            message:error.message
        })
    }
 }
 exports.postcategary = async(req, res)=>{
    try {
        const data = req.body
        data.image = req.file.filename
        const categary = await cate.create(data)
        res.status(201).json({
            status:"success",
            message:"categary post successfully",
            data:categary
        })
    } catch (error) {
         res.status(404).json({
            status:"Fail",
            message:error.message
        })
    }
 }

 exports.editcategary = async(req, res)=>{
    try {
        const data = req.params.id
        const categary = await cate.findByIdAndUpdate(data, req.body, {new: true})
        res.status(201).json({
            status:"success",
            message:"categary edit successfully",
            data: categary
        })
    } catch (error) {
        res.status(404).json({
            status:"Fail",
            message:error.message
            
        }) 
    }
 }

 exports.deletecategary = async(req, res)=>{
    try {
        const id = req.params.id
        const categary = await cate.findByIdAndDelete(id)
        res.status(201).json({
            status:"success",
            message:"delete categary successfully",
            data: categary
        })
    } catch (error) {
         res.status(404).json({
            status:"Fail",
            message:error.message
        })
    }
 }