import express from "express";
import {
  create,
  deleteById,
  getAll,
  getById,
  updateById,
} from "./customer.controller";

const router = express.Router();

// api/v1/customer/ here

router.route("/").get(getAll).post(create)
router.route("/:id").get(getById).put(updateById).delete(deleteById)

export default router;
