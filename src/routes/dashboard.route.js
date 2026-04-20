import { Router } from "express";
import dashboardController from "../controllers/dashboard.controller.js";
import adminMiddleware  from "../middlewares/admin.middleware.js";

const dashboardRouter = Router()

dashboardRouter.get("/dashboard", adminMiddleware,dashboardController.homepage);


export default dashboardRouter
