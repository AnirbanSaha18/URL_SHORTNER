import wrapAsync from "../utils/tryCatchWrapper.js";
import { registerUser, loginUser } from "../services/auth.service.js";
import { cookieOptions } from "../config/config.js";

export const register_User = wrapAsync(async (req, res) => {
  const {name, email, password} = req.body;
  const {token, user}= await registerUser(name, email, password);
  req.user = user;
  res.cookie("accessToken", token, cookieOptions); // Set the cookie with the access token
  res.status(201).json({message: "User created"});
});

export const login_User = wrapAsync(async (req, res) => {
  const {email, password} = req.body;
  const {token,user} = await loginUser(email, password);
  req.user = user;
  res.cookie("accessToken", token, cookieOptions); // Set the cookie with the access token
  res.status(200).json({ user: user,message: "User logged in"});
});

export const logout_user = wrapAsync( async (req, res) => {
    res.clearCookie("accessToken", cookieOptions)
    res.status(200).json({message:"logout success"})
})

export const get_current_user = wrapAsync( async (req, res) => {
    res.status(200).json({user:req.user})
})