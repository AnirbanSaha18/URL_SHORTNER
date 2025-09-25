import express from 'express';
import { register_User, login_User, logout_user, get_current_user } from '../controller/auth.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post("/register", register_User);
router.post("/login", login_User);
router.post("/logout", logout_user);
router.get("/me", authMiddleware, get_current_user);
export default router;
