import express from "express";
import { desk } from "./desk/index.js";

const app = express();
app.use(express.json());
app.use("/api", desk);
app.listen(Number(process.env.PORT || 8300));
