import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config()

const MONGO_URI = process.env.MONGO_URI;

if(!MONGO_URI){
    console.log("Database connection string is missing")
    process.exit(1)
}

export const connectToDb = async () => {
    try {
        await mongoose.connect(MONGO_URI)
        console.log("Database connected")
    } catch (error) {
        console.log(`Error while connecting to db: ${error}`)
        process.exit(1)
    }
}