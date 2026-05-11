import { Request, Response } from "express"
import { loginService, registerService } from "../services/auth.service";


export const registerUser = async(req: Request, res: Response):Promise<void> => {
    const {email, password, name, avatar} = req.body

    try {
        if(!email || !password || !name ) {
            res.status(400).json({
                success: false,
                msg: "All fields required"
            })
        }

        const result = await registerService({res, email ,password, name, avatar})

        res.status(200).json({
            success: true, 
            msg: "User created successfully!!", 
            name: result.name,
            email: result.email,
            avatar: result.avatar,
            token: result.token
        })
        
    } catch (error) {
        console.log("Error in register User: ", error);
        res.status(500).json({
            success: false, 
            msg: "Server error"
        })
    }
}

export const loginUser = async (req: Request, res: Response):Promise<void> => {
    const { email, password } = req.body

    try {
        if (!email || !password) {
            res.status(400).json({
                success: false,
                msg: "Email and password required!"
            })
        }

        const result = await loginService({ res, email, password })

        res.status(200).json({
            success: true,
            msg: "User login successfully!!", 
            name: result?.name,
            email: result?.email,
            avatar: result?.avatar,
            token: result?.token
        })

    } catch (error) {
        console.log("Error in register User: ", error);
        res.status(500).json({
            success: false,
            msg: "Server error"
        })
    }
 }

