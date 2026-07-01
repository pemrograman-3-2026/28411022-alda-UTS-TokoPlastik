import { Router } from "express";

import {createTransaksi, getAllTransaksi, getTransaksiById, updateTransaksi, deleteTransaksi,} from "../controllers/transaksi.controller.js";

const router = Router();

router.post("/create", createTransaksi);
router.put("/update/:id", updateTransaksi);
router.get("/get-all", getAllTransaksi);
router.get("/get/:id", getTransaksiById);
router.delete("/delete/:id", deleteTransaksi);

export default router;