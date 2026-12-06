import express from "express";
import authMiddleware from "../middlewares/authMiddlewares.js"
import isAdmin from "../middlewares/isAdmin.js"
import {
  userCreate,
  userView,
  login,
  logout,
  profile,
  deleteUser,
  updateUser,
  refreshToken,
  forgotPassword,
  resetPassword
} from "../controller/userController.js";
const userRouter = express.Router();

userRouter.post("/create", userCreate);
userRouter.get("/view", userView);
userRouter.post("/login", login);
userRouter.post("/logout", logout);
userRouter.get("/profile",authMiddleware, profile);
userRouter.delete("/deleteuser/:id",authMiddleware,isAdmin,deleteUser)
userRouter.put("/updateuser/:id",authMiddleware,isAdmin,updateUser)
// userRouter.put("/updateuser/:id",updateUser)
userRouter.post("/refreshtoken",refreshToken)
userRouter.post("/forgotpassword",forgotPassword)
userRouter.put("/resetpassword",resetPassword)
export default userRouter;
