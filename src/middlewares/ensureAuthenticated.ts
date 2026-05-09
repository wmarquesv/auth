import { AppError } from "@/utils/AppError";
import { Request, Response, NextFunction } from "express";

function ensureAuthenticated(
  request: Request,
  response: Response,
  next: NextFunction
) {
  const authHeader = request.headers.authorization;

  if (!authHeader) {
    throw new AppError("Token não informado", 401);
  }

  const [, token] = authHeader.split(" ");

  return next();
}

export { ensureAuthenticated };
