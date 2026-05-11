import { Response } from 'express';
import {Document, Types} from 'mongoose'

export interface UserProps extends Document {
    email: string;
    password: string;
    name?: string;
    avatar?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface ConversationProps extends Document {
    _id: Types.ObjectId;
    type: "direct" | "group";
    name?: string;
    participants: Types.ObjectId[];
    lastMessage?: Types.ObjectId;
    createdBy?: Types.ObjectId;
    avatar?: string;
    createdAt?: Date;
    updatedAt?: Date;
}


export type registerDTO = {
    email: string, 
    password: string, 
    name: string, 
    avatar: string, 
    res: Response
}

export type loginDTO = {
    email: string,
    password: string,
    res: Response
}

