import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";



const app= express();
const port = 4000;

app.use(express.json())

app.use(cors())

// db connection 
connectDB();


// API endpoints
app.use("/api/food",foodRouter)


app.get("/",(req,res)=>{
    res.send("API WORKING")

})

app.listen(port,()=>{
    console.log(`Server Started on http://localhost:${port}`)
})

//mongodb+srv://indarawasthi2002_db_user:<db_password>@cluster0.heipz4v.mongodb.net/?