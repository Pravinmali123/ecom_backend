const express = require('express')
const router = express.Router()
const categary = require("../controller/cat")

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

router.get("/", categary.getcategary)
router.post("/postcategary", upload.single('image'), categary.postcategary)
router.patch("/editcategary/:id", upload.single('image'), categary.editcategary)
router.delete("/deletecategary/:id", categary.deletecategary)

module.exports = router