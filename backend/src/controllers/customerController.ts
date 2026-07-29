import { Request, Response } from "express";
import prisma from "../prisma";

/**
 * CREATE CUSTOMER
 * POST /api/customers
 */
export async function createCustomer(
  req: Request,
  res: Response
) {
  try {
    const {
      name,
      mobile,
      email,
      businessName,
      gstNumber,
      customerType,
      address,
      status,
      followUpDate,
      notes,
    } = req.body;

    // Validate required fields
    if (
      !name ||
      !mobile ||
      !businessName ||
      !customerType ||
      !address
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Name, mobile, business name, customer type and address are required",
      });
    }

    // Validate customer type
    const validCustomerTypes = [
      "RETAIL",
      "WHOLESALE",
      "DISTRIBUTOR",
    ];

    if (!validCustomerTypes.includes(customerType)) {
      return res.status(400).json({
        success: false,
        message:
          "Customer type must be RETAIL, WHOLESALE or DISTRIBUTOR",
      });
    }

    // Validate status
    const validStatuses = [
      "LEAD",
      "ACTIVE",
      "INACTIVE",
    ];

    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message:
          "Status must be LEAD, ACTIVE or INACTIVE",
      });
    }

    // Create customer
    const customer = await prisma.customer.create({
      data: {
        name,
        mobile,
        email: email || null,
        businessName,
        gstNumber: gstNumber || null,
        customerType,
        address,
        status: status || "LEAD",
        followUpDate: followUpDate
          ? new Date(followUpDate)
          : null,
        notes: notes || null,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Customer created successfully",
      data: customer,
    });
  } catch (error) {
    console.error("Create customer error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create customer",
    });
  }
}

/**
 * GET ALL CUSTOMERS
 * GET /api/customers
 */
export async function getCustomers(
  req: Request,
  res: Response
) {
  try {
    const {
      search,
      status,
      customerType,
      page = "1",
      limit = "10",
    } = req.query;

    const pageNumber = Math.max(Number(page), 1);

    const limitNumber = Math.min(
      Math.max(Number(limit), 1),
      100
    );

    const skip =
      (pageNumber - 1) * limitNumber;

    // Build search/filter conditions
    const where: any = {};

    // Search by name, mobile or business name
    if (search) {
      where.OR = [
        {
          name: {
            contains: String(search),
            mode: "insensitive",
          },
        },
        {
          mobile: {
            contains: String(search),
          },
        },
        {
          businessName: {
            contains: String(search),
            mode: "insensitive",
          },
        },
      ];
    }

    // Filter by status
    if (status) {
      where.status = String(status);
    }

    // Filter by customer type
    if (customerType) {
      where.customerType = String(customerType);
    }

    // Get customers and total count
    const [customers, total] =
      await prisma.$transaction([
        prisma.customer.findMany({
          where,
          orderBy: {
            createdAt: "desc",
          },
          skip,
          take: limitNumber,
        }),

        prisma.customer.count({
          where,
        }),
      ]);

    return res.status(200).json({
      success: true,
      data: customers,
      pagination: {
        page: pageNumber,
        limit: limitNumber,
        total,
        totalPages: Math.ceil(
          total / limitNumber
        ),
      },
    });
  } catch (error) {
    console.error("Get customers error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch customers",
    });
  }
}

/**
 * GET CUSTOMER BY ID
 * GET /api/customers/:id
 */
export async function getCustomerById(
  req: Request,
  res: Response
) {
  try {
    const id = req.params.id as string;

    const customer =
      await prisma.customer.findUnique({
        where: {
          id,

        },
        include: {
          followUps: {
            orderBy: {
              createdAt: "desc",
            },
          },
        },
      });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: customer,
    });
  } catch (error) {
    console.error(
      "Get customer by ID error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch customer",
    });
  }
}

/**
 * UPDATE CUSTOMER
 * PUT /api/customers/:id
 */
export async function updateCustomer(
  req: Request,
  res: Response
) {
  try {
    const id = req.params.id as string;

    const {
      name,
      mobile,
      email,
      businessName,
      gstNumber,
      customerType,
      address,
      status,
      followUpDate,
      notes,
    } = req.body;

    // Check customer exists
    const existingCustomer =
      await prisma.customer.findUnique({
        where: {
          id,
        },
      });

    if (!existingCustomer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    // Validate customer type
    if (
      customerType &&
      ![
        "RETAIL",
        "WHOLESALE",
        "DISTRIBUTOR",
      ].includes(customerType)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid customer type",
      });
    }

    // Validate status
    if (
      status &&
      ![
        "LEAD",
        "ACTIVE",
        "INACTIVE",
      ].includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid customer status",
      });
    }

    // Update customer
    const customer =
      await prisma.customer.update({
        where: {
          id,
        },
        data: {
          ...(name !== undefined && {
            name,
          }),

          ...(mobile !== undefined && {
            mobile,
          }),

          ...(email !== undefined && {
            email: email || null,
          }),

          ...(businessName !== undefined && {
            businessName,
          }),

          ...(gstNumber !== undefined && {
            gstNumber: gstNumber || null,
          }),

          ...(customerType !== undefined && {
            customerType,
          }),

          ...(address !== undefined && {
            address,
          }),

          ...(status !== undefined && {
            status,
          }),

          ...(followUpDate !== undefined && {
            followUpDate: followUpDate
              ? new Date(followUpDate)
              : null,
          }),

          ...(notes !== undefined && {
            notes: notes || null,
          }),
        },
      });

    return res.status(200).json({
      success: true,
      message:
        "Customer updated successfully",
      data: customer,
    });
  } catch (error) {
    console.error(
      "Update customer error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to update customer",
    });
  }
}

/**
 * DELETE CUSTOMER
 * DELETE /api/customers/:id
 */
export async function deleteCustomer(
  req: Request,
  res: Response
) {
  try {
    const id = req.params.id as string;

    // Check customer exists
    const existingCustomer =
      await prisma.customer.findUnique({
        where: {
          id,
        },
      });

    if (!existingCustomer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    // Delete customer
    await prisma.customer.delete({
      where: {
        id,
      },
    });

    return res.status(200).json({
      success: true,
      message:
        "Customer deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete customer error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to delete customer",
    });
  }
}