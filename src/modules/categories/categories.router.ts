import auth from "../../middleware/auth";
import { Role } from "../../middleware/auth";
import express, { Router } from 'express';
import { CategoryController } from "./categories.controlller";


const router = express.Router();


router.post(
    "/",
    auth(Role.ADMIN),
    CategoryController.createCategory
);

router.put("/:id", auth(Role.ADMIN), CategoryController.updateCategory);

router.delete("/:id", auth(Role.ADMIN), CategoryController.deleteCategory);


router.get("/", CategoryController.getAllCategories);






export const CategoryRouter: Router = router;