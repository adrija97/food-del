import express  from "express"
import cors from 'cors'
import { connectDB } from "./config/db.js"
import userRouter from "./routes/userRoute.js"
import foodRouter from "./routes/foodRoute.js"
import 'dotenv/config'
import cartRouter from "./routes/cartRoute.js"
import orderRouter from "./routes/orderRoute.js"
import { clerkMiddleware } from '@clerk/express'

// app config
const app = express()
const port = process.env.PORT || 4000;


// middlewares
app.use(express.json())
app.use(cors())
app.use(
  clerkMiddleware({
    publishableKey: "pk_test_Y2l2aWwtZ2F6ZWxsZS05Ny5jbGVyay5hY2NvdW50cy5kZXYk",
    secretKey: "sk_test_5BHPralxP4X8JSTZqLyyZTmV8ZpdV8cvYH5SmKlbHF",
  })
);

// db connection
connectDB()

// api endpoints
app.use("/api/v1/webhook", userRouter);
app.use("/api/food", foodRouter)
app.use("/images",express.static('uploads'))
app.use("/api/cart", cartRouter)
app.use("/api/order",orderRouter)

app.get("/", (req, res) => {
    res.send("API Working")
  });

app.listen(port, () => console.log(`Server started on http://localhost:${port}`))