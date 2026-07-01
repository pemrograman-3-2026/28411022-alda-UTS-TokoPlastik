import { Router } from "express"
import { create, deleteCategory, getAllCategory, getCategoryById, updateCategory } from "../controllers/category.controller.js"

const router = Router()
router.post('/create', create)
router.get('/get-all', getAllCategory)
router.get('/get/:id', getCategoryById)
router.put('/update/:id', updateCategory)
router.delete('/delete/:id', deleteCategory)

export default router
