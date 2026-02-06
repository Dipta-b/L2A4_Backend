import { resolveTxt } from "node:dns";
import { prisma } from "../../lib/prisma";

const createFood = async (
    data: {
        name: string;
        description?: string;
        price: number;
        imageUrl?: string;
        categoryId: string;
    },
    providerProfileId: string
) => {
    return prisma.meal.create({
        data: {
            name: data.name,
            description: data.description,
            price: Number(data.price),
            imageUrl: data.imageUrl,
            categoryId: data.categoryId,
            providerId: providerProfileId
        }
    });
};





const getAllFoods = async () => {
    const result = await prisma.meal.findMany();
    return result;
}



export const foodService = {
    createFood,
    getAllFoods,

}