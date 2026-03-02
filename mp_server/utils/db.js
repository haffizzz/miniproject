import mongoose from "mongoose";
import "dotenv/config";

const DB_URL = process.env.URL;

export async function connectDB() {
    try {
        if (!DB_URL) {
            throw new Error("MONGO_URI IS MISSING IN .ENV")
        }
        await mongoose.connect(DB_URL);
        console.log("Database connected");
    } catch (e) {
        console.error("Database not connected:", e.message);
        process.exit(1);
    }
}