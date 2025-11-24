import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import { getParts, createPart, deletePart } from "../controllers/partController";

const router = Router();

router.get("/", authMiddleware, getParts);
router.post("/", authMiddleware, createPart);
router.delete("/:id", authMiddleware, deletePart);

export default router;
