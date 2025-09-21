import express from "express";
import mongoose from "mongoose";
import { databaseConnection } from "./src/config/database.js";
import authRouter from './src/routes/auth-routes.routes.js';
import bodyParser from "body-parser";
import dotenv from 'dotenv';
import User from "./src/models/user.model.js";
const app = express();
dotenv.config();
databaseConnection();

app.use(express.json());
app.use(bodyParser.urlencoded({extended: true}));

app.use('/api/auth', authRouter);
// app.use('/api/profile', profileRouter);

// app.get("/", (req, res) => {
//   res.send("Hello World");
// });

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});