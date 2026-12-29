import { Router } from "express";
import auth from "../middleware/auth.js";
import cosmeticController from "../controllers/cosmeticController.js";
const cosmeticRouter = Router()

//Для пользователя
cosmeticRouter.get("/getcosmetic", cosmeticController.GetCosmetic)
cosmeticRouter.get("/getcosmetic/:id", cosmeticController.GetCosmetic)
cosmeticRouter.post("/addcosmetic", auth.authUser, cosmeticController.CreateCosmetic)

//Для владельца или админа
cosmeticRouter.patch("/updatedish/:id", auth.authUser, cosmeticController.UpdateCosmetic)
cosmeticRouter.delete("/deletedish/:id", auth.authUser, cosmeticController.DeleteCosmetic)

export default cosmeticRouter