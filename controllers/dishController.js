import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const createDish = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      is_veg,
      available,
      category_id
    } = req.body;

    const category = await prisma.category.findFirst({
      where: {
        id: category_id,
        owner_id: req.user.id
      }
    });

    if (!category) {
      return res.status(404).json({
        message: "Category not found"
      });
    }

    const dish = await prisma.dish.create({
      data: {
        name,
        description,
        price,
        is_veg,
        available,
        category_id
      }
    });

    res.status(201).json(dish);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to create dish"
    });
  }
};

export const getDishes = async (req, res) => {
  try {
    const dishes = await prisma.dish.findMany({
      where: {
        category: {
          owner_id: req.user.id
        }
      },
      include: {
        category: true
      }
    });

    res.json(dishes);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch dishes"
    });
  }
};

export const updateDish = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const {
      name,
      description,
      price,
      is_veg,
      available
    } = req.body;

    const dish = await prisma.dish.updateMany({
      where: {
        id,
        category: {
          owner_id: req.user.id
        }
      },
      data: {
        name,
        description,
        price,
        is_veg,
        available
      }
    });

    res.json(dish);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to update dish"
    });
  }
};

export const deleteDish = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.dish.deleteMany({
      where: {
        id,
        category: {
          owner_id: req.user.id
        }
      }
    });

    res.json({
      message: "Dish deleted"
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to delete dish"
    });
  }
};