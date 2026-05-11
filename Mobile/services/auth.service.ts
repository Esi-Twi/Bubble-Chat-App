import { API_URL } from "@/constants";
import axios from "axios"

export const login = async(
    email: string, 
    password: string
): Promise<{token: string}> => {
    try {
        const response = await axios.post(`${API_URL}/api/v1/auth/login`, {
            email, 
            password, 
        })

        return response.data
        
    } catch (error: any) {
        console.log("Error in mobile login route:", error);
        const msg = error?.response.data.msg || "Login failed"
        throw new Error(msg)
    }
}



export const register = async (
    email: string,
    password: string, 
    name: string, 
    avatar: string | null
): Promise<{ token: string }> => {
    try {
        const response = await axios.post(`${API_URL}/api/v1/auth/register`, {
            email,
            password,
            name, 
            avatar
        })

        console.log(response.data);
        return response.data

    } catch (error: any) {
        console.log("Error in mobile login route:", error);
        const msg = error?.response?.data?.msg || error?.message || "Login failed"
        throw new Error(msg)
    }
}