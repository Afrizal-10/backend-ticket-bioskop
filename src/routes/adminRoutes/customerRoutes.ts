import express from "express";
import {
  getCustomers,
  getTransactions,
  getWalletTransaction,
} from "../../controllers/customerController";

const customerRoutes = express.Router();

customerRoutes.get("/customers", getCustomers);
customerRoutes.get("/wallet-transactions", getWalletTransaction);
customerRoutes.get("/ticket-transactions", getTransactions);

export default customerRoutes;
