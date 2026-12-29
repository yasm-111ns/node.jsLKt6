import { Router } from "express";
import admin from "../middleware/admin.js";
import auth from "../middleware/auth.js";
import categoryController from "../controllers/categoryController.js";


const router = Router()

router.get("/allcategories", categoryController.GetAllCategories)



//админы

router.post("/categories", auth.authUser, admin.checkAdmin, categoryController.CreateCategories)
router.patch("/categories/:id", auth.authUser, admin.checkAdmin, categoryController.UpdateCategories)
router.delete("/categories/:id", auth.authUser, admin.checkAdmin, categoryController.DeleteCategories)



export default router