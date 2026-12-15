import express from "express";
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import authrouter from "./routes/auth.route.js"

dotenv.config()
const app = express();  
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authrouter);


export default app;