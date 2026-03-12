import mongoose from "./dp/index.js"
import dotenv from "dotenv";
import express from "express"
import userRouter from "./routes/posts/index.js";
import cors from"cors"
const app = express()
dotenv.config()
app.use(express.json())
const port = 3000

app.use(cors())
mongoose.connection.on("open" , ()=>{
    console.log("DB connected");
})
mongoose.connection.on("error", (error)=>{
    console.log("DB error occurated" ,error);
    
})
app.use('/api', userRouter);
app.listen(port , ()=>{
    console.log(`server is ready${port}`);
    
})

