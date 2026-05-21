import { Request, Response } from 'express';
import prisma from '../utils/prisma';

export const dashboardStats = async (_req: Request, res: Response) => {
  const totalOrders = await prisma.order.count();
  const totalRevenue = await prisma.order.aggregate({ _sum: { total: true } });
  const totalCustomers = await prisma.user.count();
  const recentReservations = await prisma.reservation.findMany({ orderBy: { reservationAt: 'desc' }, take: 5 });

  res.json({
    totalOrders,
    totalRevenue: totalRevenue._sum.total ?? 0,
    totalCustomers,
    recentReservations,
  });
};

export const listOrders = async (_req: Request, res: Response) => {
  const orders = await prisma.order.findMany({ include: { user: true, orderItems: { include: { menuItem: true } }, payment: true } });
  res.json(orders);
};

export const manageMenu = async (_req: Request, res: Response) => {
  const menuItems = await prisma.menuItem.findMany({ include: { category: true, inventory: true } });
  res.json(menuItems);
};
