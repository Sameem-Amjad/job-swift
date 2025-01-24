import {
  createService,
  deleteByIdService,
  getAllService,
  getByIdService,
  updateByIdService,
} from "./customer.service";

import { TryCatch } from "../../../middlewares/error";

export const getAll = TryCatch(async (req, res, next) => {
  const customers = await getAllService();
  return res.send({ succes: true, customers: customers });
});

export const getById = TryCatch(async (req, res, next) => {
  const customer = await getByIdService(req?.params?.id);
  return res.send({ succes: true, customer: customer });
});

export const updateById = TryCatch(async (req, res, next) => {
  const customer = await updateByIdService(req?.params?.id, req.body);
  return res.send({
    succes: true,
    customer,
    message: "customer updated successfully!",
  });
});

export const deleteById = TryCatch(async (req, res, next) => {
  const customer = await deleteByIdService(req?.params?.id);
  return res.send({
    succes: true,
    customer,
    message: "customer deleted successfully!",
  });
});

export const create = TryCatch(async (req, res, next) => {
  const customer = await createService(req.body);
  return res.send({
    succes: true,
    customer,
    message: "customer created successfully!",
  });
});
