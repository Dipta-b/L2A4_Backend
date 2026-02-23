import express, { Application } from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth";
import cors from "cors";
import { MealRouter } from "./modules/meals/meal.router";
import { CategoryRouter } from "./modules/categories/categories.router";

const app: Application = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
}));

app.all("/api/auth/*splat", toNodeHandler(auth));

app.use("/meals", MealRouter);

app.use("/categories", CategoryRouter);

const PORT = process.env.PORT || 3000;

app.get("/", (_req, res) => {
    res.send("Hello, World!");
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
