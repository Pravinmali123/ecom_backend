  const express = require('express')
  const router = express.Router()

  const product = require("../controller/product")

  const multer = require("multer");
  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, './public/images')
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
      cb(null, file.originalname + '-' + uniqueSuffix)
    }
  })

  const upload = multer({ storage: storage })
  // console.log(upload);
  

  router.get("/", product.getproduct)
  router.get("/search", product.searchProduct);

router.get("/:id", product.getsingleproduct);
  router.post("/postproduct", upload.single('Image'), product.postproduct)
  router.patch("/editproduct/:id", upload.single("Image"), product.editproduct)
  router.delete("/deleteproduct/:id", product.deleteproduct)
 

  module.exports = router