const mongoose = require("mongoose")
const register = new mongoose.Schema({
    name:String,
    email:String,
    password:String
})
module.exports = mongoose.model("signup", register)