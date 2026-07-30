import { Router } from "express";
import {
  createSalesChallan,
  getAllSalesChallans,
  getSalesChallanById,
} from "../controllers/salesChallanController";

const router = Router();

/**
 * Get All Challans
 */
router.get("/", getAllSalesChallans);

/**
 * Get One Challan
 */
router.get("/:id", getSalesChallanById);

/**
 * Create Challan
 */
router.post("/", createSalesChallan);

export default router;