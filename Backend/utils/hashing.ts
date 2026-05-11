import bcrypt from "bcryptjs";


export const hashPassword = (password: string, salt: number) => {
    return bcrypt.hash(password, salt)
}

export const comparePassword = (password:string, hashedPasswrod: string) => {
    return bcrypt.compare(password, hashedPasswrod)
}
