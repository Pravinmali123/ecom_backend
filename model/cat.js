const mongoose = require('mongoose')
const data = new mongoose.Schema({
    categary:String,
    // description:String,
    image:String
})
module.exports = mongoose.model('categary', data)   