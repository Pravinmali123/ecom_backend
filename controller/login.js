// const login = require('../model/login')
const login = require('../model/register')
const jwt = require("jsonwebtoken")
const bcrypt = require('bcrypt')

exports.getlogin = async(req, res) =>{
    try {
        const data = await login.find()
        
        res.status(201).json({
            status: 'success',
            message: "login is successfully",
            data: data

        })
    } catch (error) {
        res.status(404).json({
            status: "fail",
            message: error.message
        })
    }

}

exports.postlogin = async(req, res) => {

    try {

        const data = req.body
        // console.log(data);
        
        const login1 = await login.findOne({ email: data.email})
        console.log(data.email)
        console.log(login1)

       if (!login1) {
    return res.status(404).json({
        
        message: "User not found"
    })
}

                 const pass = await bcrypt.compare(data.password , login1.password)
                 
 if (!pass) {
    return res.status(400).json({
        message: "Invalid password"
    })
}

        const token = jwt.sign({id : login1._id} , 'point')
        
        res.status(201).json({
            status: "success",
            message: "login post successfully",
            data : login1,
            token
        })
    

    } catch (error) {

         res.status(404).json({
            status: "fail",
             message: error.message

    })

}
}
