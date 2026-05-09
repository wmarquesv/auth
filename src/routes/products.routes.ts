import { Router } from "express";
import { ProductsController } from "@/controllers/products-controller.js";

import { ensureAuthenticated } from "@/middlewares/ensureAuthenticated.js";
import { verifyUserAuthorization } from "@/middlewares/verifyUserAutorization.js";

const productsRoutes = Router();
const productsController = new ProductsController();

productsRoutes.get("/", productsController.index);
productsRoutes.post(
  "/",
  ensureAuthenticated,
  verifyUserAuthorization(["admin", "sale"]),
  productsController.create
);

export { productsRoutes };
