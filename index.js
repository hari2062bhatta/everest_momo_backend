import express from "express"
import dotenv from "dotenv"
import connection from "./src/config/database.js"
import productRouter from "./src/routes/productRoutes.js"
import userRouter from "./src/routes/userRoutes.js"
import CartRouter from "./src/routes/CartRoutes.js"
import cors from "cors"
import cookieParser from "cookie-parser"
import orderRouter from "./src/routes/orderRoutes.js"

dotenv.config()
const app = express()

app.set("trust proxy", 1)
app.use(express.json())
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
)
app.use(cookieParser())

app.use("/api/product", productRouter)
app.use("/api/user", userRouter)
app.use("/api/cart", CartRouter)
app.use("/api/order", orderRouter)

app.get("/", (req, res) => {
  res.send("This Is home page ")
})

app.use((err, req, res, next) => {
  console.error("ERROR:", err)
  res.status(err.http_code || 500).json({
    success: false,
    message: err.message || "Something went wrong",
  })
})

const port = process.env.PORT || 5000

const start = async () => {
  await connection()
  app.listen(port, () => {
    console.log(`server has started at port ${port}`)
  })
}

start()