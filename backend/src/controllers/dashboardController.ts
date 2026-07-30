import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getDashboardStats = async (
  req: Request,
  res: Response
) => {
  try {
    const totalCustomers = await prisma.customer.count();

    const totalProducts = await prisma.product.count();

    const lowStock = await prisma.product.count({
      where: {
        currentStock: {
          lte: 10,
        },
      },
    });

    res.json({
      success: true,
      data: {
        totalCustomers,
        totalProducts,
        lowStock,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};