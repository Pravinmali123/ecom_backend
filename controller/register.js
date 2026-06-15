const register = require('../model/register')
const jwt = require("jsonwebtoken")
const bcrypt = require('bcrypt')

const nodemailer = require("nodemailer");

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: "malipravin2024.katargam@gmail.com",
    pass: "pdnejngyzdcjflyx",
  },
   tls: {
    rejectUnauthorized: false
  }
});

const sendmail = async(email) =>{
    try {
  const info = await transporter.sendMail({
    from: '"pravinmali24899@gmail.com', // sender address
    to: email, // list of recipients
    subject: "Hello", // subject line
    text: "Hello world?", // plain text body
    html: "<b><h2>Registration Successful</h2></b>", // HTML body
  });

  console.log("Message sent: %s", info.messageId);
  // Preview URL is only available when using an Ethereal test account
  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
} catch (err) {
  console.error("Error while sending mail:", err);
}
}


exports.getregister = async(req, res) =>{
    try {
        const data = await register.find()
        res.status(201).json({
            status: 'success',
            message: "sign up is successfully",
            data: data

        })
    } catch (error) {
        res.status(404).json({
            status: "fail",
            message: error.message
        })
    }
}

exports.postregister = async(req, res)=>{
    try {
         const data = req.body

         if (!data.name || !data.email || !data.password) {
      return res.status(400).json({
        status: "fail",
        message: "All fields required"
      });
    }

   const exist = await register.findOne({ email: data.email });
    if (exist) {
      return res.status(400).json({
        status: "fail",
        message: "Email already registered"
      });
    }

       
        data.password = await bcrypt.hash(data.password , 10)

        const sign = await register.create(data)

       await sendmail(data.email)

       const token = jwt.sign({id : sign._id} , 'point')
        
        res.status(201).json({
            status: "success",
            message: "sign up post successfully",
            data : sign,
            token
        })
    } catch (error) {
         res.status(404).json({
            status: "fail",
            message: error.message
        })
    }
}