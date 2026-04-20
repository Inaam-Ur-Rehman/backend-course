import express from "express";
import {connectToDb} from "./utils/db.js"
import cookieParser from "cookie-parser";
import userRouter from "./routes/user.route.js";
import { errorHandler } from "./middlewares/errorHandler.middleware.js";
import dashboardRouter from "./routes/dashboard.route.js";
import productsRouter from "./routes/product.route.js";


const app = express()

connectToDb()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

app.use("/api/auth", userRouter)
app.use("/api/admin", dashboardRouter)
app.use("/api/products", productsRouter)

app.use((req,res,next)=>{
    const error = new Error(`Route-${req.originalUrl} not found`)
    res.status(404)
    next(error)
})


app.use(errorHandler)
export default app

