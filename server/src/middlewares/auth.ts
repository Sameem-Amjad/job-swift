import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import ErrorHandler from "../utils/utility-class";

import { JWT_SECRET } from "../config/config";

export const isAuthenticated = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req?.headers.authorization?.split(" ")[1];
  if (!token) return next(new ErrorHandler("Login first!", 403));

  try {
    const decodedData = jwt.verify(token!, JWT_SECRET!) as { _id: String };
    req.user = decodedData;
    next();
  } catch (error) {
    return next(new ErrorHandler("Invalid token!", 401));
  }
};


export const isAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!(req.user!.role == "Admin"))
    return next(
      new ErrorHandler("Only admin have access to this api route!", 401)
    );
  next();
};

