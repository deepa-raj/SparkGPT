import express from "express"
import "dotenv/config"
import cors from "cors"
import connectDB from "./configs/db.js"
import userRouter from "./routes/userRoutes.js"
import chatRouter from "./routes/chatRoutes.js"
import messageRouter from "./routes/messageRoutes.js"
import mongoose from "mongoose"
import creditRouter from "./routes/creditRoutes.js"
import { stripeWebhooks } from "./controllers/webhooks.js"

const app = express()

//console.log("MONGO_URL used:", process.env.MONGODB_URI)

await connectDB()

// Stripe Webhooks
app.post("/api/stripe", express.raw({type: "application/json"}), stripeWebhooks)


//console.log("Connected to DB: ", mongoose.connection.name)

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.get("/", (req, res)=> res.send("Server is Live!"))
app.use("/api/user", userRouter)
app.use("/api/chat", chatRouter)
app.use("/api/message", messageRouter)
app.use("/api/credit", creditRouter)



const PORT = process.env.PORT || 3000

// Vercel imports this file and calls the exported handler directly for
// each request — it does not run app.listen(). Only start a real listener
// when running locally (e.g. `npm run server`) or on a traditional host.
if (!process.env.VERCEL) {
    app.listen(PORT, ()=>{
        console.log(`Server is running on port ${PORT}`)
    })
}

export default app