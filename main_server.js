
// Importing the necessary dependence for the User Authentication api backend projects


import express from "express"

// router/auth api userRoutes
import userRoutes from "./routers/auth_api_userRoute.js"

import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()

//initialing / Calling express
const app = express()

// middlewares
app.use(express.json())
app.use(cors())

// userRoute middleware
app.use('/api/auth',userRoutes)

//Port number
const Port = process.env.PORT_NUMBER||3000

// Database connectinon
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("Mongoose Database Connected Successfully"))
.catch((error)=>console.log(error))
console.log(process.env.MONGO_URI)

//Routes sending an information from the main server to the frontend/url
app.get("/",(req,res)=>{
    res.send("Server Connected to the URL")
})




app.listen(Port,()=>{
    console.log(`Express server is listening on http://localhost:${Port}...`)
})



