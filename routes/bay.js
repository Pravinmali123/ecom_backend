const express = require("express")
const router = express.Router()

const baynow = require("../controller/bay")

router.get("/", baynow.getbay)
router.post("/postbay", baynow.postbay)
router.delete("/deletebay/:id", baynow.deletebay)

module.exports = router