import { Request, Response } from "express";
import { PrismaClient, ChallanStatus } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * CREATE SALES CHALLAN
 */
export const createSalesChallan = async (
  req: Request,
  res: Response
) => {
  try {
    const { customerId, items } = req.body;

    if (!customerId || !items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Customer and items are required",
      });
    }

    // Temporary logged-in user
    const user = await prisma.user.findFirst();

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "No user found",
      });
    }

    // Validate Customer
    const customer = await prisma.customer.findUnique({
      where: {
        id: customerId,
      },
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    let totalQuantity = 0;

    // Validate Products
    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: {
          id: item.productId,
        },
      });

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product not found: ${item.productId}`,
        });
      }

      if (product.currentStock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `${product.name} has insufficient stock`,
        });
      }

      totalQuantity += item.quantity;
    }

    // Generate Challan Number
    const challanNumber = `CH-${Date.now()}`;

    // Create Challan
    const challan = await prisma.salesChallan.create({
      data: {
        challanNumber,
        customerId,
        totalQuantity,
        status: ChallanStatus.CONFIRMED,
        createdById: user.id,
      },
    });

    // Create Challan Items + Update Stock
    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: {
          id: item.productId,
        },
      });

      if (!product) continue;

      await prisma.salesChallanItem.create({
        data: {
          challanId: challan.id,
          productId: product.id,
          productName: product.name,
          sku: product.sku,
          unitPrice: product.unitPrice,
          quantity: item.quantity,
        },
      });

      await prisma.product.update({
        where: {
          id: product.id,
        },
        data: {
          currentStock: {
            decrement: item.quantity,
          },
        },
      });
    }

    return res.status(201).json({
      success: true,
      message: "Sales Challan Created Successfully",
      data: challan,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

/**
 * GET ALL SALES CHALLANS
 */
export const getAllSalesChallans = async (
  req: Request,
  res: Response
) => {
  try {
    const challans = await prisma.salesChallan.findMany({
      include: {
        customer: true,
        items: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.json({
      success: true,
      data: challans,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

/**
 * GET SALES CHALLAN BY ID
 */
export const getSalesChallanById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id as string;
    const challan = await prisma.salesChallan.findUnique({
      where: {
        id,
      },
      include: {
        customer: true,
        items: true,
      },
    });

    if (!challan) {
      return res.status(404).json({
        success: false,
        message: "Sales Challan not found",
      });
    }

    return res.json({
      success: true,
      data: challan,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};