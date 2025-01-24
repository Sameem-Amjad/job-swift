import ErrorHandler from "../../../utils/utility-class";

import { Customer } from "./customer.model";

export const getAllService = async () => {
  let customers = await Customer.find({});
  return customers;
};

export const deleteByIdService = async (id: string) => {
  const customer = await Customer.findByIdAndDelete(id);
  if (!customer) {
    throw new ErrorHandler("No customer found", 404);
  }
  return customer;
};

export const updateByIdService = async (id: string, data: any) => {
  const customer = await Customer.findByIdAndUpdate(id, data, { new: true });
  if (!customer) {
    throw new ErrorHandler("No customer found", 404);
  }
  return customer;
};

export const getByIdService = async (id: string) => {
  const customer = await Customer.findByIdAndUpdate(id);
  if (!customer) {
    throw new ErrorHandler("No customer found", 404);
  }
  return customer;
};

export const createService = async (data: any) => {
  const customer = await Customer.create({ ...data });
  return customer;
};

