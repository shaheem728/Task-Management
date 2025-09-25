const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config()
//Generate Token
const generateToken = (userId) =>{
    return jwt.sign({id:userId},process.env.JWT_SECRET,{expiresIn:'7d'})
}

//Register a new User
//Post api/auth/register
//access Public
const registerUser = async(req,res)=>{
    try{
       const {name,email,password} = req.body;
       //check if user already exists
       const userExists = await User.findOne({email})
       if(userExists){
        return res.status(400).json({message:'User already exists'})
       }
       //Hash password
       const salt = await bcrypt.genSalt(10);
       const hashedPassword = await bcrypt.hash(password, salt);
        //Create new user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });
        //Return user data with JWT
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id)
        })
    }catch(err){
        return res.status(500).json({message:"Server error", message: err.message});
    }
     
}

//Login User
// Post api/auth/login
const loginUser = async(req,res)=>{
  try{
    const {email,password} = req.body;
    const user = await User.findOne({email})
    if(!user){
        return res.status(401).json({message:'Invalid email & password'})
    }

    //Compare password
    const isMatch = await bcrypt.compare(password,user.password)
    if(!isMatch){
        return res.status(401).json({message :'Invalid password' })
    }
     //Return user data with Jwt
     res.json({
         _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id)
     })
  }catch(err){
    res.status(500).json({message:"Server error",error:err.message})
  }
}

module.exports = {registerUser,loginUser}