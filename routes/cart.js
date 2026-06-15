const express = require('express')
const router = express.Router()

 const cart1 = require("../controller/cart")
const cart = require('../model/cart')

//    const multer = require("multer");
//    const storage = multer.diskStorage({
//      destination: function (req, file, cb) {
//        cb(null, './public/images')
//      },
//      filename: function (req, file, cb) {
//        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
//        cb(null, file.originalname + '-' + uniqueSuffix)
//      }
//    })
 
//    const upload = multer({ storage: storage })

 router.get("/", cart1.getcart)
 router.post("/postcart",  cart1.postcart)
 router.delete("/deletecart/:id",   cart1.deletecart)
router.patch("/updatecart/:id", cart1.updatecart)

module.exports = router