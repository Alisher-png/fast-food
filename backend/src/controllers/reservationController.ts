import { Request, Response } from 'express';
import prisma from '../utils/prisma';

export const createReservation = async (req: Request, res: Response) => {
  const { userId } = req.user ?? {};
  const { guestCount, reservationAt } = req.body;
  if (!userId) return res.status(401).json({ message: 'Unauthorized' });

  const reservation = await prisma.reservation.create({
    data: {
      userId,
      guestCount,
      reservationAt: new Date(reservationAt),
    },
  });
  res.status(201).json(reservation);
};

export const listReservations = async (_req: Request, res: Response) => {
  const reservations = await prisma.reservation.findMany({ include: { user: true, order: true } });
  res.json(reservations);
};

export const updateReservation = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  const reservation = await prisma.reservation.update({ where: { id }, data: { status } });
  res.json(reservation);
};
