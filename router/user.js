import express from "express";
import { createUser, getAllUser } from "../controllers/UserController.js";

//init router
const router = express.Router();

//routing
router.get("/", getAllUser);
router.post("/", createUser);


//export router
export default router;