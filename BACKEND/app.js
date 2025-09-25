import express from 'express';

import dotenv from 'dotenv';
import connectDB from './config/mongo.config.js';  
import short_url from './routes/short_url.route.js';
import { redirectFromShortUrl } from './controller/short_url.controller.js';
import { errorHandler } from './utils/errorHandler.js';
import auth_route from './routes/auth.routes.js';
import user_route from './routes/user.routes.js';
import cors from 'cors';
import { attachUser } from './utils/attachUser.js';
import cookieParser from 'cookie-parser';
dotenv.config("./.env");

const app = express();
app.use(cors(
    {
        origin: "http://localhost:5173",
        credentials: true,
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    }
));//Here we set the origin to "http://localhost:5173" so it's allow only that particular domain!!
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(attachUser);

app.use("/api/user", user_route);
app.use("/api/auth", auth_route);
app.use("/api/create", short_url);
app.get("/:id", redirectFromShortUrl);
app.use(errorHandler)

app.listen(3000,()=>{
    connectDB();
    console.log("Server running on http://localhost:3000/api/create");
});



