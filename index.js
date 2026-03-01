import mongoose from "./dp/index.js"
import dotenv from "dotenv";
import express from "express"
import userRoutes from "./routes/user.routes.js"
const app = express()
dotenv.config()
app.use(express.json())
const port = 3000

mongoose.connection.on("open" , ()=>{
    console.log("DB connected");
})
mongoose.connection.on("error", (error)=>{
    console.log("DB error occurated" ,error);
    
})
app.use('/api/users', userRoutes);
app.listen(port , ()=>{
    console.log(`server is ready${port}`);
    
})

