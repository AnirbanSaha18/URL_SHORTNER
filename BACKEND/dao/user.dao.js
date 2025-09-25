import user from "../models/user.model.js";
import bcrypt from "bcrypt";
import { BadRequestError } from "../utils/errorHandler.js";
import UrlModel from "../models/short_url.model.js";
const validatePassword = (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    if (password.length < minLength) {
        throw new BadRequestError("Password must be at least 8 characters long");
    }
    
    if (!hasUpperCase) {
        throw new BadRequestError("Password must contain at least one uppercase letter");
    }
    
    if (!hasSpecialChar) {
        throw new BadRequestError("Password must contain at least one special character");
    }
};
const validateAndNormalizeEmail = (email) => {
    if (!email || typeof email !== 'string') {
        throw new BadRequestError("Email is required");
    }
    
    // Remove spaces and convert to lowercase
    const normalizedEmail = email.replace(/\s+/g, '').toLowerCase();
    
    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(normalizedEmail)) {
        throw new BadRequestError("Please enter a valid email address");
    }
    
    return normalizedEmail;
};

export const findUserByEmail = async (email) => {
    const normalizedEmail = validateAndNormalizeEmail(email);
    return await user.findOne({email: normalizedEmail}).select('+password');
}
export const findUserById = async (id) => {
    return await user.findById(id)
}
export const createUser = async (name, email, password) => {
    const newUser = new user({name, email, password})
    // Validate and normalize email
    const normalizedEmail = validateAndNormalizeEmail(email);
    newUser.email = normalizedEmail;
    // Validate password before creating user
    validatePassword(password);
    newUser.password = await bcrypt.hash(password, 10);
    await newUser.save()
    return newUser
}
export const getAllUserUrlsDao = async (id) => {
    return await UrlModel.find({user:id})
}
