import {
  getAllUser,
  getUser,
  createUser,
  updateUser,
  deleteUser,
  loginUser,
} from "../controllers/userControllers.js";
import express from "express";

const router = express.Router();

router.route("/").get(getAllUser);
router.route("/signup").post(createUser);
router.route("/login").post(loginUser);
router.route("/profile").get(getUser);
router.route("/:id").put(updateUser).delete(deleteUser);

export default router;
