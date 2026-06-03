import express from "express";
import dotenv from "dotenv/config";
import dbConnection from "./config/mongodb.js";
import userRouter from "./routes/userRoute.js";

let app = express();
let PORT = 3000;
app.use(express.json());

dbConnection();

app.use("/users", userRouter);


app.listen(PORT, () => {
    console.log(`app is listening now on http://localhost:${PORT}`);
});


