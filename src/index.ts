import "reflect-metadata";
import express from "express";
import bodyParser from "body-parser";
import todoRoutes from "./routes/todoRoutes";
import { AppDataSource } from "./data-source";
import cors from "cors";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use("/api", todoRoutes);

AppDataSource.initialize().then(() => {
    console.log("Database connected!");
    app.listen(3000, () => console.log("Server running on http://localhost:3000"));
}).catch(err => console.log(err));
