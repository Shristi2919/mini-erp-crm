import { Request, Response } from "express";
import { PrismaClient, StockMovementType } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * STOCK IN
 */
export const stockIn = async (req: Request, res: Response) => {
  try {
    const { productId, quantity, reason } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({
        success: false,
        message: "Product and quantity required",
      });
    }

    const product = await prisma.product.findUnique({
      where: {
        id: productId,
      },
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Get first available user
    const user = await prisma.user.findFirst();

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "No user found. Please create an admin user first.",
      });
    }

    // Update stock
    await prisma.product.update({
      where: {
        id: productId,
      },
      data: {
        currentStock: {
          increment: Number(quantity),
        },
      },
    });

    // Create stock movement
    const movement = await prisma.stockMovement.create({
      data: {
        productId,
        quantity: Number(quantity),
        movementType: StockMovementType.IN,
        reason: reason || "Stock In",
        createdById: user.id,
      },
    });

    return res.status(200).json({
      success: true,
      data: movement,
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
 * STOCK OUT
 */
export const stockOut = async (req: Request, res: Response) => {
  try {
    const { productId, quantity, reason } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({
        success: false,
        message: "Product and quantity required",
      });
    }

    const product = await prisma.product.findUnique({
      where: {
        id: productId,
      },
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    if (product.currentStock < Number(quantity)) {
      return res.status(400).json({
        success: false,
        message: "Insufficient Stock",
      });
    }

    // Get first available user
    const user = await prisma.user.findFirst();

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "No user found. Please create an admin user first.",
      });
    }

    // Update stock
    await prisma.product.update({
      where: {
        id: productId,
      },
      data: {
        currentStock: {
          decrement: Number(quantity),
        },
      },
    });

    // Create stock movement
    const movement = await prisma.stockMovement.create({
      data: {
        productId,
        quantity: Number(quantity),
        movementType: StockMovementType.OUT,
        reason: reason || "Stock Out",
        createdById: user.id,
      },
    });

    return res.status(200).json({
      success: true,
      data: movement,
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
 * INVENTORY HISTORY
 */
export const getInventoryHistory = async (
  req: Request,
  res: Response
) => {
  try {
    const history = await prisma.stockMovement.findMany({
      include: {
        product: true,
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      data: history,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};