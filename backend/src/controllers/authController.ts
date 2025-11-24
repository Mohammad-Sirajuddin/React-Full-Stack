import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { users, User } from "../models/user";

const JWT_SECRET = "ilovekiara";

export function signUp(req: Request, res: Response) {
  const { username, email, password } = req.body;

  users.push({ username, email, password });

  res.json({ message: "You are Signed Up." });
}

export function signIn(req: Request, res: Response) {
  const { email, password } = req.body;

  const foundUser = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!foundUser) {
    return res.json({ message: "User not registered" });
  }

  const token = jwt.sign({ email: foundUser.email }, JWT_SECRET);
  foundUser.token = token;

  res.json({ message: "SignIn Successfull", token: token });
}
