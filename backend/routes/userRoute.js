import express from 'express';
import { authenticateWithClerk } from '../controllers/userController.js';
const userRouter = express.Router();

userRouter.route("/clerk").post(authenticateWithClerk);

export default userRouter;