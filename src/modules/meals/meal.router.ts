import express from "express";
import auth, { Role } from "../../middleware/auth";
import { mealController } from "./meal.controller";

const router = express.Router();

// 🔹 Public
router.get("/", mealController.getAllMeals);
router.get("/:id", mealController.getMealById);

// 🔹 Provider (must be logged in as PROVIDER)
router.post("/", auth(Role.PROVIDER), mealController.createMeal);
router.put("/:id", auth(Role.PROVIDER), mealController.updateMeal);
router.delete("/:id", auth(Role.PROVIDER), mealController.deleteMeal);

export const MealRouter = router;
