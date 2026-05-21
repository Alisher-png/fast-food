import { Request, Response } from 'express';
import prisma from '../utils/prisma';

export const listCategories = async (_req: Request, res: Response) => {
  const categories = await prisma.category.findMany({ include: { menuItems: true } });
  res.json(categories);
};

export const listMenuItems = async (req: Request, res: Response) => {
  const { category, search } = req.query;
  const where: any = {};
  if (category) where.category = { slug: String(category) };
  if (search) {
    where.OR = [
      { name: { contains: String(search), mode: 'insensitive' } },
      { description: { contains: String(search), mode: 'insensitive' } },
    ];
  }

  const items = await prisma.menuItem.findMany({ where, include: { category: true, inventory: true } });
  res.json(items);
};

export const getMenuItem = async (req: Request, res: Response) => {
  const { slug } = req.params;
  const item = await prisma.menuItem.findUnique({ where: { slug }, include: { category: true, reviews: true } });
  if (!item) return res.status(404).json({ message: 'Menu item not found' });
  res.json(item);
};
