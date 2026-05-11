import { Response } from "express";
import User from "../models/user"
import { loginDTO, registerDTO } from "../types";
import { comparePassword, hashPassword } from "../utils/hashing";
import { generateToken } from "../utils/token";

export const registerService = async(input:registerDTO ) => {
    let user = await User.findOne({email: input.email}); 
    //check if user exists
    if(user) {
        input.res.status(500).json({
            success: false,
            msg: "User already exists"
        })
    }
    //create new user
    user = new User({
        email : input.email,
        password : input.password, 
        name : input.name, 
        avatar: input.avatar || "", 
    })

    //hash password
    user.password = await hashPassword(input.password, 10)
    await user.save()

    //get token 
    const token = generateToken(user)

    return {
        name: user.name, 
        email: user.email, 
        avatar: user.avatar,
        token
    }
}


export const loginService = async (input: loginDTO) => {
    let user = await User.findOne({ email: input.email });
    if (!user) {
        input.res.status(400).json({
            success: false,
            msg: "Invalid credentials"
        })
        return;
    }
    
    const isMatch = await comparePassword(input.password, user.password)
    if (!isMatch) {
        input.res.status(400).json({
            success: false,
            msg: "Invalid credentials"
        })
        return;
    }

    const token = generateToken(user)

    return {
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        token
    }
}
