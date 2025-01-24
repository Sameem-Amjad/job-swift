import bcrypt from "bcrypt";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import ErrorHandler from "../../../utils/utility-class";

import { User } from "./user.model";
import { JWT_SECRET } from "../../../config/config";

export const getAllService = async () => {
  const Users = await User.find({});
  return Users;
};

export const dellByIdService = async (id: string) => {
  try {
    let user = await User.findById(id);
    if (!user) {
      throw new Error("User not found");
    }
    await User.findByIdAndDelete(id);
    return User;
  } catch (error: any) {
    console.log("errrrr", error.message);
    throw new Error(error.message);
  }
};

export const updateMyProfileDetails = async (id: string, data: any) => {
  try {
    let details = await User.findByIdAndUpdate(id, data, {
      new: true,
    });
    return details;
  } catch (error: any) {
    console.log("errrrr", error.message);
    throw new Error(error.message);
  }
};

export const updateByIdService = async (id: string, data: any) => {
  try {
    let details = await User.findByIdAndUpdate(id, data, {
      new: true,
    });
    if (!details) {
      throw new ErrorHandler("User not found", 404);
    }
    return details;
  } catch (error: any) {
    console.log("errrrr", error.message);
    throw new Error(error.message);
  }
};

export const loginService = async (data: any) => {
  const user = await User.findOne({ email: data.email });
  console.log(user)
  if (!user) {
    throw new ErrorHandler("Invalid email or password", 400);
  }

  const isMatch = await bcrypt.compare(data.password, user.password);
  if (!isMatch) {
    throw new ErrorHandler("Incorrect password", 401);
  }
  const token = jwt?.sign(
    { id: user._id, role: user.role },
    JWT_SECRET as any,
    {
      expiresIn: "24h",
    }
  );
  return token;
};

export const createService = async (data: any) => {
  const existingUser = await User.findOne({ email: data.email });
  if (existingUser) {
    throw new ErrorHandler("User email already exists", 400);
  }

  // Hash the password
  const hashedPassword = await bcrypt.hash(data.password, 10);

  // Generate a random 4-digit verification code
  const verificationCode = Math.floor(1000 + Math.random() * 9000).toString();

  // Hash the verification code before saving
  const hashedVerificationCode = await bcrypt.hash(verificationCode, 10);

  // Create a new user with 'isVerified' set to false
  const user = await User.create({
    ...data,
    password: hashedPassword,
    verificationCode: hashedVerificationCode,
    isVerified: false,
  });

  const token = jwt?.sign(
    { id: user._id, role: user.role },
    JWT_SECRET as any,
    {
      expiresIn: "24h",
    }
  );

  return { token, user, verificationCode };
};

export const verifyEmailService = async (email: string, code: string) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new ErrorHandler("User not found", 404);
  }

  if (user.isVerified) {
    throw new ErrorHandler("Email is already verified", 400);
  }
  
  const isMatch = await bcrypt.compare(code, user.verificationCode || "");


  if (!isMatch) {
    throw new ErrorHandler("Invalid verification code", 400);
  }

  console.log(isMatch)
  user.isVerified = true;
  user.verificationCode = undefined;
  await user.save();
};




export const getMyDetails = async (id: string) => {
  try {
    const user = await User.findOne({ _id: id }).select('-password -verificatonCode');
    if (!user) {
      throw new ErrorHandler("User not found", 404);
    }
    return user;
  } catch (error: any) {
    console.log("errrrr122", error.message);
    throw new Error(error.message);
  }
};
