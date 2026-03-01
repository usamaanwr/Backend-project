import mongoose  from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const url = `mongodb+srv://${process.env.DB_URL}:${process.env.DB_PASSWORD}@backend-student.ympv9h1.mongodb.net/?appName=${process.env.DB_APP}`
mongoose.connect(url);

export default mongoose 