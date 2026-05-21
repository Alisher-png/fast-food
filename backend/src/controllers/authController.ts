import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../utils/prisma';

const createToken = (payload: object, secret: string, expiresIn: string) => jwt.sign(payload, secret, { expiresIn });

export const registerUser = async (req: Request, res: Response) => {
  const { email, password, firstName, lastName } = req.body;
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return res.status(409).json({ message: 'Email already registered' });

  const hashed = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({ data: { email, password: hashed, firstName, lastName } });

  const accessToken = createToken({ userId: user.id, role: user.role }, process.env.JWT_ACCESS_SECRET || 'secret', '15m');
  const refreshToken = createToken({ userId: user.id, role: user.role }, process.env.JWT_REFRESH_SECRET || 'refreshsecret', '7d');

  await prisma.refreshToken.create({ data: { token: refreshToken, userId: user.id, expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) } });

  res.status(201).json({ user: { id: user.id, email: user.email }, accessToken, refreshToken });
};

export const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

  const accessToken = createToken({ userId: user.id, role: user.role }, process.env.JWT_ACCESS_SECRET || 'secret', '15m');
  const refreshToken = createToken({ userId: user.id, role: user.role }, process.env.JWT_REFRESH_SECRET || 'refreshsecret', '7d');

  await prisma.refreshToken.create({ data: { token: refreshToken, userId: user.id, expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) } });

  res.json({ user: { id: user.id, email: user.email }, accessToken, refreshToken });
};

export const refreshToken = async (req: Request, res: Response) => {
  const { token } = req.body;
  if (!token) return res.status(400).json({ message: 'Refresh token required' });
  try {
    const payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET || 'refreshsecret') as { userId: string; role: string };
    const stored = await prisma.refreshToken.findUnique({ where: { token } });
    if (!stored || stored.expiresAt < new Date()) return res.status(401).json({ message: 'Refresh token invalid' });

    const accessToken = createToken({ userId: payload.userId, role: payload.role }, process.env.JWT_ACCESS_SECRET || 'secret', '15m');
    res.json({ accessToken });
  } catch (error) {
    res.status(401).json({ message: 'Invalid refresh token' });
  }
};
