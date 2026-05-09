import { Router } from "express";
import { ProductsController } from "@/controllers/products-controller.js";

import { ensureAuthenticated } from "@/middlewares/ensureAuthenticated.js";

const productsRoutes = Router();
const productsController = new ProductsController();

productsRoutes.get("/", productsController.index);
productsRoutes.post("/", ensureAuthenticated, productsController.create);

export { productsRoutes };
