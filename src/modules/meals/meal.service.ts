import { prisma } from "../../lib/prisma";

// 🟢 Public: Get all available meals
const getAllMeals = async () => {
    return prisma.meal.findMany({
        where: { isAvailable: true },
        include: {
            provider: {
                select: {
                    id: true,
                    restaurant: true,
                    address: true,
                    phone: true,
                },
            },
            category: {
                select: {
                    id: true,
                    name: true,
                },
            },
            reviews: true,
        },
        orderBy: { createdAt: "desc" },
    });
};

// 🟢 Public: Get single meal by ID
const getMealById = async (id: string) => {
    const meal = await prisma.meal.findUnique({
        where: { id },
        include: {
            provider: {
                select: {
                    id: true,
                    restaurant: true,
                    address: true,
                    phone: true,
                },
            },
            category: true,
            reviews: {
                include: {
                    user: {
                        select: { id: true, name: true, email: true },
                    },
                },
            },
        },
    });

    if (!meal) throw new Error("Meal not found");

    return meal;
};

// 🟢 Provider: Create a meal
const createMeal = async (
    providerId: string,
    data: {
        name: string;
        description?: string;
        price: number;
        imageUrl?: string;
        categoryId: string;
    }
) => {
    return prisma.meal.create({
        data: {
            name: data.name,
            description: data.description,
            price: Number(data.price),
            imageUrl: data.imageUrl,
            categoryId: data.categoryId,
            providerId,
        },
    });
};

// 🟢 Provider: Update a meal
const updateMeal = async (
    mealId: string,
    providerId: string,
    data: Partial<{
        name: string;
        description?: string;
        price?: number;
        imageUrl?: string;
        categoryId?: string;
        isAvailable?: boolean;
    }>
) => {
    // Ensure provider owns the meal
    const meal = await prisma.meal.findUnique({ where: { id: mealId } });
    if (!meal) throw new Error("Meal not found");
    if (meal.providerId !== providerId)
        throw new Error("You are not allowed to update this meal");

    return prisma.meal.update({
        where: { id: mealId },
        data,
    });
};

// 🟢 Provider: Delete a meal
const deleteMeal = async (mealId: string, providerId: string) => {
    const meal = await prisma.meal.findUnique({ where: { id: mealId } });
    if (!meal) throw new Error("Meal not found");
    if (meal.providerId !== providerId)
        throw new Error("You are not allowed to delete this meal");

    return prisma.meal.delete({ where: { id: mealId } });
};

export const mealService = {
    getAllMeals,
    getMealById,
    createMeal,
    updateMeal,
    deleteMeal,
};
