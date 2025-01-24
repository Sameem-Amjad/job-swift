import mongoose, { model } from "mongoose";

const schema = new mongoose.Schema(
  {
    name: { type: String },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    image: { type: String },
    crNumber: { type: String }, // null if type == customer
    serialNo: { type: String }, // will be handled by me
    joinedOn: { type: Date, default: Date.now },
    address: { type: String },
    customerType: { type: String, enum: ["individual", "business"] }, // null if type == supplier
    type: { type: String, enum: ["customer", "supplier"] },
  },
  { timestamps: true }
);

export const Customer = model("Customer", schema);
// done
