import { Request, Response } from "express"
import { categoryService } from "./categories.service";


const createCategory = async (req: Request, res: Response) => {
    try {
        console.log("🔥 CREATE CATEGORY HIT");
        console.log("BODY 👉", req.body);
        const user = req.user;
        if (!user) return res.status(401).json({ error: "Unauthorized" });

        if (user.role !== "ADMIN") {
            return res.status(403).json({ error: "Only admins can create categories" });
        }
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ error: "Category name is required" });
        }
        const result = await categoryService.createCategory(name);
        return res.status(201).json(result);

    } catch (e: any) {
        console.error("❌ CREATE CATEGORY ERROR:", e);
        return res.status(500).json({ error: e.message });
    }
};



const getAllCategories = async (_req: Request, res: Response) => {
    try {
        console.log("🔥 GET ALL CATEGORIES HIT");

        const categories = await categoryService.getAllCategories();

        return res.status(200).json({
            message: "Categories fetched successfully",
            data: categories
        });

    } catch (e: any) {
        console.error("❌ GET CATEGORIES ERROR:", e);
        return res.status(500).json({ error: "Failed to fetch categories" });
    }
};


const updateCategory = async (req: Request, res: Response) => {
    try {
        console.log("🔥 UPDATE CATEGORY HIT");

        const { id } = req.params;
        const { name } = req.body;

        if (!id) {
            return res.status(400).json({ error: "Category ID is required" });
        }

        if (!name) {
            return res.status(400).json({ error: "Category name is required" });
        }

        const result = await categoryService.updateCategory(id as string, name);

        return res.status(200).json({
            message: "Category updated successfully",
            data: result
        });

    } catch (e: any) {
        console.error("❌ UPDATE CATEGORY ERROR:", e);
        return res.status(400).json({ error: e.message });
    }
};

const deleteCategory = async (req: Request, res: Response) => {
    try {
        console.log("🔥 DELETE CATEGORY HIT");

        const { id } = req.params;

        if (!id) {
            return res.status(400).json({ error: "Category ID is required" });
        }

        await categoryService.deleteCategory(id as string);

        return res.status(200).json({
            message: "Category deleted successfully"
        });

    } catch (e: any) {
        console.error("❌ DELETE CATEGORY ERROR:", e);
        return res.status(400).json({ error: e.message });
    }
};



export const CategoryController = {
    createCategory,
    updateCategory,
    deleteCategory,
    getAllCategories
};
