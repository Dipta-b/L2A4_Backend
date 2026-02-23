import { Request, Response } from "express";
import { mealService } from "./meal.service";
import { prisma } from "../../lib/prisma";

export const createMeal = async (req: Request, res: Response) => {
    // 1. Initial Authentication Guard
    if (!req.user) {
        return res.status(401).json({ error: "Unauthorized: Please log in." });
    }

    // 2. Authorization Guard
    if (req.user.role !== "PROVIDER") {
        return res.status(403).json({ error: "Access Denied: Only providers can create meals." });
    }

    try {
        const userId = req.user.id;
        const { name, price, categoryId, description, imageUrl } = req.body;

        // 3. Request Body Validation
        if (!name || !price || !categoryId) {
            return res.status(400).json({
                error: "Missing fields: name, price, and categoryId are required.",
            });
        }

        // 4. Fetch or "Lazy-Create" Provider Profile
        // This solves the "profile not found" error if the login hook failed.
        let providerProfile = await prisma.providerProfile.findUnique({
            where: { userId },
        });

        if (!providerProfile) {
            console.warn(`[RECOVERY] Creating missing profile for provider: ${userId}`);
            providerProfile = await prisma.providerProfile.create({
                data: {
                    userId,
                    restaurant: "My Restaurant",
                    address: "Not set",
                },
            });
        }

        // 5. Create the Meal in the Database
        const meal = await prisma.meal.create({
            data: {
                name,
                price: Number(price),
                description: description || "",
                imageUrl: imageUrl || null,
                providerId: providerProfile.id,
                categoryId,
            },
            include: {
                category: true,
            }
        });

        // 6. Success Response
        return res.status(201).json({
            message: "Meal created successfully",
            data: meal,
        });

    } catch (error: any) {
        console.error("CREATE_MEAL_SERVER_ERROR:", error);

        // Handle Prisma specific errors (e.g., foreign key failures)
        if (error.code === 'P2003') {
            return res.status(400).json({ error: "Invalid categoryId provided." });
        }

        return res.status(500).json({ error: "Internal server error. Please try again later." });
    }
};

// 🔹 Public: Get all meals
const getAllMeals = async (req: Request, res: Response) => {
    try {
        const meals = await mealService.getAllMeals();
        return res.status(200).json({ data: meals });
    } catch (e: any) {
        return res.status(500).json({ error: e.message });
    }
};

// 🔹 Public: Get meal by ID
const getMealById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const meal = await mealService.getMealById(id as string);
        return res.status(200).json({ data: meal });
    } catch (e: any) {
        return res.status(404).json({ error: e.message });
    }
};




// 🔹 Provider: Update meal
const updateMeal = async (req: Request, res: Response) => {
    try {
        const providerId = req.user!.id;
        const { id } = req.params;
        const data = req.body;

        const meal = await mealService.updateMeal(id as string, providerId, data);
        return res.status(200).json({ data: meal });
    } catch (e: any) {
        return res.status(400).json({ error: e.message });
    }
};

// 🔹 Provider: Delete meal
const deleteMeal = async (req: Request, res: Response) => {
    try {
        const providerId = req.user!.id;
        const { id } = req.params;

        await mealService.deleteMeal(id as string, providerId);
        return res.status(200).json({ message: "Meal deleted successfully" });
    } catch (e: any) {
        return res.status(400).json({ error: e.message });
    }
};

export const mealController = {
    getAllMeals,
    getMealById,
    createMeal,
    updateMeal,
    deleteMeal,
};
