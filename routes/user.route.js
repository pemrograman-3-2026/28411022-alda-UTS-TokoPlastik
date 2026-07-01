import express from "express"
import { getAllUser, login, register } from "../controllers/user.controller.js"

const router = express.Router()
router.post('/register', register)
router.post('/login', login)
router.get("/get-all", getAllUser);
export default router
