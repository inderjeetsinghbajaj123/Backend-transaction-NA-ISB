import express, { Router } from "express"
import { registerUser } from "../controllers/auth.controller";

const authrouter = Router()

authrouter.post("/register", registerUser)


export default authrouter;