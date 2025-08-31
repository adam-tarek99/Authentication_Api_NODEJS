import express from "express";
import { getAllUsers } from "../controllers/userController.js";
import verifyJWT from "../views/middleware/verifyJWT.js";

const router = express.Router();

router.use(verifyJWT);
router.route("/").get(getAllUsers);

export default router;
