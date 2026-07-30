import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/**
 * Create Product
 */
export const createProduct = async (req: Request, res: Response) => {
  try {
    const {
      name,
      sku,
      category,
      unitPrice,
      currentStock,
      minStockAlert,
      warehouse,
    } = req.body;

    if (
      !name ||
      !sku ||
      !category ||
      unitPrice === undefined ||
      currentStock === undefined ||
      minStockAlert === undefined ||
      !warehouse
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    const existing = await prisma.product.findUnique({
      where: {
        sku,
      },
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "SKU already exists.",
      });
    }

    const product = await prisma.product.create({
      data: {
        name,
        sku,
        category,
        unitPrice,
        currentStock,
        minStockAlert,
        warehouse,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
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
 * Get All Products
 */
export const getProducts = async (
  req: Request,
  res: Response
) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const search = (req.query.search as string) || "";

    const skip = (page - 1) * limit;

    const products = await prisma.product.findMany({
      where: {
        OR: [
          {
            name: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            sku: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            category: {
              contains: search,
              mode: "insensitive",
            },
          },
        ],
      },
      skip,
      take: limit,
      orderBy: {
        createdAt: "desc",
      },
    });

    const total = await prisma.product.count({
      where: {
        OR: [
          {
            name: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            sku: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            category: {
              contains: search,
              mode: "insensitive",
            },
          },
        ],
      },
    });

    return res.status(200).json({
      success: true,
      page,
      total,
      data: products,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}/**
 * Get Product By ID
 */
export const getProductById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id as string;

    const product = await prisma.product.findUnique({
      where: {
        id,
      },
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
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
 * Update Product
 */
export const updateProduct = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id as string;

    const {
      name,
      sku,
      category,
      unitPrice,
      currentStock,
      minStockAlert,
      warehouse,
    } = req.body;

    const existing = await prisma.product.findUnique({
      where: {
        id,
      },
    });

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const updated = await prisma.product.update({
      where: {
        id,
      },
      data: {
    ...(name && { name }),
    ...(sku && { sku }),
    ...(category && { category }),
    ...(unitPrice !== undefined && { unitPrice }),
    ...(currentStock !== undefined && { currentStock }),
    ...(minStockAlert !== undefined && { minStockAlert }),
    ...(warehouse && { warehouse }),
},
    });

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: updated,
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
 * Delete Product
 */
export const deleteProduct = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id as string;

    const existing = await prisma.product.findUnique({
      where: {
        id,
      },
    });

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    await prisma.product.delete({
      where: {
        id,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};