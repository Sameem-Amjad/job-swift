import mongoose, { model } from "mongoose";

const rolesEnum = [
  "Admin",
  "User"
];

export interface IUser extends Document {
  email: string;
  password: string;
  isVerified: boolean;
  image: string;
  role: string
  verificationCode?: string; // Make this field optional
}

const schema = new mongoose.Schema<IUser>(
  {
    // name: { type: String, required: true },
    // phone: { type: String },
    email: { type: String, required: true, unique: true },
    // serialNo: { type: String },
    // address: { type: String },
    password: { type: String, required: true },
    image: { type: String, default: "" },
    verificationCode: { type: String, default: undefined },
    isVerified: { type: Boolean, default: false },
    role: {
      type: String,
      enum: rolesEnum,
      default: "User",
      required: true,
    },
  },
  { timestamps: true }
);

export const User = model("User", schema);

// done
