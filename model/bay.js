const mongoose = require("mongoose");

const baynow = new mongoose.Schema({

   name:{
      type:String,
       required: [true, 'Enter your name'],
        unique: true
   },

   email:{
      type:String,
       required: [true, 'Enter your email'],
        
   },

   mo_no: Number,

   address: String,

   products: [

      {

         product_name: String,

         price: Number,

         quantity: Number,


      }

   ],

   totalPrice: Number

}, {
   timestamps: true
});

module.exports = mongoose.model("bay", baynow);