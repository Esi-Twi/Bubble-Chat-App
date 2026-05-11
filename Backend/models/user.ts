import mongoose from "mongoose"
import { UserProps } from "../types"

const UserSchema = new mongoose.Schema<UserProps>({
    email: {
        type: String, 
        required: true, 
        lowercase: true, 
        trim: true, 
        unique: true
    }, 
    password: {
        type: String, 
        required: true
    }, 
    name: {
        type: String, 
        required: true
    }, 
    avatar: {
        type: String, 
        default: ""
    }, 
    createdAt: {
        type: Date, 
        default: Date.now
    }, 
    updatedAt: {
        type: Date,
        default: Date.now
    },
})

export default mongoose.model<UserProps>("User", UserSchema)



