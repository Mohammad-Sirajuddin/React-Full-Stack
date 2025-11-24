import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = "ilovekiara";

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.token as string;

  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  try {
    const data = jwt.verify(token, JWT_SECRET) as { email: string };
    (req as any).email = data.email;
    next();
  } catch (error) {
    res.status(403).json({ message: "Invalid or expired token" });
  }
}
