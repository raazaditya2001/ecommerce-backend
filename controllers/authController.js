const User = require("../model/User");
const generateToken = require("../utils/jwtUtils");
const bcrypt = require('bcryptjs');
const sendEmail = require("../utils/sendMail");
const registerMsg = require("../utils/registerTemp");

// register new user
const registerUser = async (req,res) => {
    const {name, email, password } = req.body;
    try{
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                message: "User already exists"
            });
        }

        // Hash
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({name , email ,password:hashedPassword});

        if(newUser){
            const otp = Math.floor(10000 + Math.random() * 900000).toString();
            const html = registerMsg(newUser,otp)
            const subject = " Registration Confirmation!"

             await sendEmail(email, subject, html);
        }
       

        res.status(201).json({
            _id : newUser._id,
            name : newUser.name,
            email: newUser.email,
            role: newUser.role,
            token: generateToken(newUser._id),
        })

    }catch(error){
        res.status(500).json({
            message:"Internal Server Error",
        })
        console.log(error.message);
    }
}

//login User
const loginUser = async (req ,res) =>{
    const { email , password } = req.body;
    try{
        const user = await User.findOne({email});
        if(user && (await bcrypt.compare(password, user.password))){
            res.json({
                _id:user._id,
                name:user.name,
                email:user.email,
                role:user.role,
                token: generateToken(user._id),
            })
        }else{
            res.status(400).json({
                message:"Invaild email or password"
            })
        }
    }catch(error){
        res.status(500).json({
            message:"Internal Server Error"
        })
        console.log(error.message);
    }
}

const getUsers = async (req,res) =>{
    try{
        const users = await User.find({}).select("-password");
        res.json(users);
    }catch(error){
        res.status(500).json({
            message:"Internal Server Error",
    })
    console.log(error.message);
    }
}

module.exports = { registerUser, loginUser , getUsers};

