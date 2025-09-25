import { nanoid } from 'nanoid';
import jsonWebToken from "jsonwebtoken";
// import { cookieOptions } from '../config/config.js';
export const generateNanoId = (length) => {
    // Generate a unique ID using nanoid with a specified length

    return nanoid(length);
}

export const signToken = (payload) =>{
    return jsonWebToken.sign(payload, process.env.JWT_SECRET, { expiresIn: "1d" });
}
export const verifyToken = (token) =>{
    const decoded = jsonWebToken.verify(token, process.env.JWT_SECRET);//verifyToken(token)returns an object like {id:userId, iat:timestamp, exp:timestamp}
    // console.log(decoded.id);
    return decoded;
}