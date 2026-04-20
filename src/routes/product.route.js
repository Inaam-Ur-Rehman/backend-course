import { Router } from "express";
import adminMiddleware  from "../middlewares/admin.middleware.js";
import productController from "../controllers/product.controller.js";

const productsRouter = Router()

productsRouter.get("/", productController.getAllProducts);
productsRouter.post("/", adminMiddleware, productController.createProduct);
productsRouter.get("/:slug", productController.getProductBySlug);
productsRouter.delete("/:slug", adminMiddleware, productController.deleteProductBySlug);


export default productsRouter
