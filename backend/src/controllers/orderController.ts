import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2024-08-01' });

export const createOrder = async (req: Request, res: Response) => {
  const { userId } = req.user ?? {};
  const { items, couponCode, paymentMethod } = req.body;
  if (!userId) return res.status(401).json({ message: 'Unauthorized' });

  const lineItems = await Promise.all(items.map(async (item: any) => {
    const menuItem = await prisma.menuItem.findUnique({ where: { id: item.menuItemId } });
    if (!menuItem) throw new Error('Invalid menu item');
    return { menuItemId: menuItem.id, quantity: item.quantity, price: menuItem.price };
  }));

  const subtotal = lineItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  let discount = 0;
  if (couponCode) {
    const coupon = await prisma.coupon.findUnique({ where: { code: couponCode, active: true } });
    if (coupon && coupon.validFrom <= new Date() && coupon.validUntil >= new Date()) {
      discount = coupon.discountType === 'PERCENTAGE' ? subtotal * (coupon.discountValue / 100) : coupon.discountValue;
    }
  }

  const total = Math.max(subtotal - discount, 0);
  const order = await prisma.order.create({
    data: {
      userId,
      total,
      orderItems: { create: lineItems },
    },
  });

  if (paymentMethod === 'stripe') {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: items.map((item: any) => ({
        price_data: {
          currency: 'usd',
          product_data: { name: item.name },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      })),
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/order-success?orderId=${order.id}`,
      cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:3000'}/checkout?cancel=true`,
    });
    return res.json({ orderId: order.id, sessionUrl: session.url });
  }

  res.status(201).json(order);
};

export const getOrder = async (req: Request, res: Response) => {
  const { id } = req.params;
  const order = await prisma.order.findUnique({ where: { id }, include: { orderItems: { include: { menuItem: true } }, payment: true } });
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
};
