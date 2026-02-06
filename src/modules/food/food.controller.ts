import { NextFunction, Request, Response } from "express";
import { foodService } from "./food.service";
import { Role } from "../../../generated/prisma";


const createFood = async (req: Request, res: Response) => {
    try {
        console.log("🔥 CREATE FOOD HIT");
        console.log("BODY 👉", req.body);

        const user = req.user;
        if (!user) return res.status(401).json({ error: "Unauthorized" });

        if (user.role !== "ADMIN") {
            return res.status(403).json({ error: "Only admins can create meals" });
        }

        const { providerProfileId, ...mealData } = req.body;

        if (!providerProfileId) {
            return res.status(400).json({ error: "providerProfileId is required" });
        }

        const result = await foodService.createFood(mealData, providerProfileId);
        return res.status(201).json(result);

    } catch (e: any) {
        console.error("❌ CREATE FOOD ERROR:", e);
        return res.status(500).json({ error: e.message });
    }
};





const getAllFoods = async (req: Request, res: Response) => {
    try {
        const result = await foodService.getAllFoods();
        return res.status(200).json(result);


    } catch (error) {
        res.status(500).json({
            error: "Internal server error!"
        })
    }
}



export const FoodController = {
    createFood,
    getAllFoods,

}