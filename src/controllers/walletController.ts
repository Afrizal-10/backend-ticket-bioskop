import {Request, Response} from "express";
import Wallet from "../models/Wallet";
import type {CustomRequest} from "../types/Request";
import WalletTransaction from "../models/WalletTransaction";
import {topupSchema} from "../utils/zodSchema";

export const getBalance = async (req: CustomRequest, res: Response) => {
  try {
    const wallet = await Wallet.findOne({
      user: req.user?.id,
    });

    return res.json({
      status: true,
      message: "Success get data",
      data: {
        balance: wallet?.balance ?? 0,
      },
    });
  } catch (error) {
    console.error("TopupBalance Error:", error); // Biar keliatan
    return res.status(500).json({
      data: null,
      message: "failed to get data",
      status: "Failed",
    });
  }
};

export const getTopUpHistory = async (req: CustomRequest, res: Response) => {
  try {
    const wallet = await Wallet.findOne({
      user: req.user?.id,
    });

    const data = await WalletTransaction.find({
      wallet: wallet?._id,
    }).select("wallet price createdAt status");

    return res.json({
      status: true,
      message: "Success get data",
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      data: null,
      message: "failed to get data",
      status: "Failed",
    });
  }
};

export const topupBalance = async (req: CustomRequest, res: Response) => {
  try {
    const parse = topupSchema.parse(req.body);

    const midtransUrl = process.env.MIDTRANS_TRANSACTION_URL ?? "";
    const midtransAuth = process.env.MIDTRANS_AUTH_STRING ?? "";

    const wallet = await Wallet.findOne({
      user: req.user?.id,
    });

    const topup = new WalletTransaction({
      wallet: wallet?._id,
      price: parse.balance,
      status: "pending",
    });

    const midtransRequest = new Request(midtransUrl, {
      method: "POST",
      body: JSON.stringify({
        transaction_details: {
          order_id: `topup-${Date.now()}`,
          gross_amount: parse.balance,
        },
        credit_card: {
          secure: true,
        },
        customer_details: {
          email: req.user?.email,
        },
        callbacks: {
          finish: process.env.SUCCESS_PAYMENT_REDIRECT,
        },
      }),
      headers: {
        Accept: "Application/json",
        "Content-Type": "Application/json",
        Authorization: `Basic ${midtransAuth}`,
      },
    });

    const midtransResponse = await fetch(midtransRequest);
    const midtransJson = await midtransResponse.json();

    await topup.save();

    return res.json({
      status: true,
      message: "Success get data",
      data: midtransJson,
    });
  } catch (error) {
    return res.status(500).json({
      data: null,
      message: "failed to topup balance",
      status: "Failed",
    });
  }
};
