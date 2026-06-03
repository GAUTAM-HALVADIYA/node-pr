import express from "express";
import {createUser, showUser, showUsers, updateUser, deleteUser} from "../controllers/userController.js";
import auth from "../middleware/auth.js";

const userRouter = express.Router()

userRouter.post("/", auth, createUser);

userRouter.get("/", showUsers);

userRouter.get("/:id", showUser);

userRouter.put("/:id", updateUser);

userRouter.delete("/:id", deleteUser);

export default userRouter