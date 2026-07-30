import { Router } from "express";

import {
  stockIn,
  stockOut,
  getInventoryHistory,
} from "../controllers/inventoryController";

const router = Router();

router.post("/stock-in", stockIn);

router.post("/stock-out", stockOut);

router.get("/history", getInventoryHistory);

export default router;