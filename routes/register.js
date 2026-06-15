const express = require('express')
const router = express.Router()

const signup = require("../controller/register")
const auth = require('../middleware/midd')
router.get("/", auth.authCheck, signup.getregister)
router.post("/postregister", signup.postregister)


module.exports = router