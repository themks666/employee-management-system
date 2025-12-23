import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoute from "./routes/auth.route.js";
import cookieParser from "cookie-parser"
import connect from "./utils/connect.js";
dotenv.config();
const app = express();
app.use(express.json())
app.use(cors());
app.use(cookieParser())

app.use("/api/auth", authRoute)
const port = process.env.PORT || 3000;
app.listen(port, async () => {
	connect();
	console.log("Server running on port:", process.env.PORT);
});
