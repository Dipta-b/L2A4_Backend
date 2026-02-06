import { prisma } from "../lib/prisma";

async function seedCategory() {
    const categoryName = "Burger";

    const existingCategory = await prisma.category.findUnique({
        where: { name: categoryName },
    });

    if (existingCategory) {
        console.log("Category already exists!", existingCategory.id);
        return;
    }

    const newCategory = await prisma.category.create({
        data: {
            name: categoryName,
        },
    });

    console.log("Category created:", newCategory.id);
}

seedCategory();
