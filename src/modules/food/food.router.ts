import auth from "../../middleware/auth";
import { Role } from "../../middleware/auth";
import express, { Router } from 'express';
import { FoodController } from "./food.controller";


const router = express.Router();


router.post(
    "/",
    auth(Role.ADMIN),
    FoodController.createFood
);


router.get("/", FoodController.getAllFoods);



export const FoodRouter: Router = router;