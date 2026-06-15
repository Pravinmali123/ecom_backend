const express = require('express')
const router = express.Router()

const login = require("../controller/login")
const auth = require('../middleware/midd')

router.get("/", auth.authCheck,  login.getlogin)
router.post("/postlogin", login.postlogin)


module.exports = router