import { Request, Response } from "express";
import { Parts, CadPart } from "../models/cadParts";

let counter:number = 0;

export function getParts(req: Request, res: Response) {
  res.json({ Parts });
}

export function createPart(req: Request, res: Response) {
  const { name, category, material, diameter } = req.body;

  if (!name || !category || !material || diameter === undefined) {
    return res.json({
      message: "Missing fields: {name, category, material, diameter}",
    });
  }

  const newPart: CadPart = {
    id: counter++,
    name,
    category,
    material,
    diameter: Number(diameter),
  };

  Parts.push(newPart);

  res.status(201).json({ message: "Part added" });
}

export function deletePart(req: Request, res: Response) {
  const id = Number(req.params.id);

  const index = Parts.findIndex((p) => p.id === id);
  if (index === -1) return res.status(404).json({ message: "Part not found" });

  Parts.splice(index, 1);
  res.json({ message: "Part deleted" });
}
