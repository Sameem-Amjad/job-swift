import { NextFunction, Request, Response } from "express";

export interface NewUserRequestBody {
    _id: string;
    // name: string;
    email: string;
    profile: string;
    password: string;
    role: "Admin" | "User";
    // gender: "male" | "female";
    // phoneNumber: string;
    // address: {
    //     country: string,
    //     state: string,
    //     street: string | "",
    //     zipCode: string,
    // };
    createdAt: Date;
    updatedAt: Date;
}

export type ControllerType = (
    req: Request,
    res: Response,
    next: NextFunction
// ) => Promise<any>;
) => Promise<void | Response<any, Record<string, any>>>;
