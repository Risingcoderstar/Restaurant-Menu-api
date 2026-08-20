import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    const category = await prisma.category.create({
      data: {
        name,
        owner_id: req.user.id
      }
    });

    res.status(201).json(category);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to create category"
    });
  }
};

export const getCategories = async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      where: {
        owner_id: req.user.id
      },
      include: {
        dishes: true
      }
    });

    res.json(categories);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch categories"
    });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name } = req.body;

    const category = await prisma.category.updateMany({
      where: {
        id,
        owner_id: req.user.id
      },
      data: {
        name
      }
    });

    res.json(category);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to update category"
    });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.category.deleteMany({
      where: {
        id,
        owner_id: req.user.id
      }
    });

    res.json({
      message: "Category deleted"
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to delete category"
    });
  }
};