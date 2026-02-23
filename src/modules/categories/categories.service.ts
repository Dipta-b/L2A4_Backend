import { prisma } from "../../lib/prisma";

const createCategory = async (name: string) => {
    return prisma.category.create({
        data: {
            name
        }
    });
};


const getAllCategories = async () => {

    const result = await prisma.category.findMany({
        orderBy: {
            name: "asc"
        }
    })
    return result
}

const updateCategory = async (id: string, name: string) => {
    return prisma.category.update({
        where: { id },
        data: { name }
    });
};

const deleteCategory = async (id: string) => {

    const category = await prisma.category.findUnique({
        where: { id }
    });

    if (!category) {
        throw new Error("Category not found");
    }

    const mealsCount = await prisma.meal.count({
        where: { categoryId: id }
    });

    if (mealsCount > 0) {
        throw new Error("Cannot delete category with existing meals");
    }


    return prisma.category.delete({
        where: { id }
    });
};



export const categoryService = {
    createCategory,
    getAllCategories,
    updateCategory,
    deleteCategory
};
