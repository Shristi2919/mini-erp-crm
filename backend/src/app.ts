import express from "express";
import cors from "cors";
import authRoutes from "./auth/authRoutes";
import customerRoutes from "./routes/customerRoutes";
import productRoutes from "./routes/productRoutes";

const app = express();

app.use(cors());
app.use(express.json());

// Authentication routes
app.use("/api/auth", authRoutes);

// Customer routes
app.use("/api/customers", customerRoutes);

app.use("/api/products", productRoutes);

// Health check API
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Mini ERP CRM API is running",
  });
});

export default app;