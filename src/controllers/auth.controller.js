import User from "../models/user.model.js";
import jwt from "jsonwebtoken"

//register api
export const registerUser = async (req, res) => {

    const {name , email , password} = req.body;
    const existUser =  await User.findOne({email:email})

    if(existUser){
        return res.status(422).jaon({
            message:"User already exist",
            status:"failed"
        })
    }

    const user = await User.create({
        name , email , password
    })

    const hash = jwt.sign({id:user._id}, process.env.JWT_SECRET, {expiresIn:"1h"})

    res.cookie("token", hash, { httpOnly: true })

    res.status(201).json({
        message:"User registered successfully",
        status:"success",
        user:{
            _id:user._id , 
            email:user.email,
            name:user.email
        }
    })

}
