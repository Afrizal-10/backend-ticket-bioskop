import {Request, Response} from "express";
import User from "../models/User";
import WalletTransaction from "../models/WalletTransaction";
import Transaction from "../models/Transaction";

export const getCustomers = async (req: Request, res: Response) => {
  try {
    const customers = await User.find({role: "customer"}).select("name email");
    return res.json({
      data: customers,
      message: "Success get Data",
      status: "Success",
    });
  } catch (error) {
    return res.status(500).json({
      data: null,
      message: "failed to get data",
      status: "Failed",
    });
  }
};

export const getWalletTransaction = async (req: Request, res: Response) => {
  try {
    const transactions = await WalletTransaction.find().populate({
      path: "wallet",
      select: "user._id",
      populate: {
        path: "user",
        select: "name",
      },
    });
    return res.json({
      data: transactions,
      message: "Success get Data",
      status: "Success",
    });
  } catch (error) {
    return res.status(500).json({
      data: null,
      message: "failed to get data",
      status: "Failed",
    });
  }
};

export const getTransactions = async (req: Request, res: Response) => {
  try {
    const transactions = await Transaction.find()
      .populate({
        path: "user",
        select: "name -_id",
      })
      .populate({
        path: "movie",
        select: "title -_id",
      })
      .populate({
        path: "theater",
        select: "name -_id",
      });
    return res.json({
      data: transactions,
      message: "Success get Data",
      status: "Success",
    });
  } catch (error) {
    return res.status(500).json({
      data: null,
      message: "failed to get data",
      status: "Failed",
    });
  }
};
