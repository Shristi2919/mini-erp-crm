import express from "express";
import cors from "cors";

import authRoutes from "./auth/authRoutes";
import customerRoutes from "./routes/customerRoutes";
import productRoutes from "./routes/productRoutes";
import dashboardRoutes from "./routes/dashboardRoutes";
import inventoryRoutes from "./routes/inventoryRoutes";
import salesChallanRoutes from "./routes/salesChallanRoutes";

const app = express();


app.use(cors());
app.use(express.json());
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/products", productRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/challans", salesChallanRoutes);

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Mini ERP CRM API is running",
  });
});

export default app;