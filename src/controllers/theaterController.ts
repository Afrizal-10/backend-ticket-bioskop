import type {Request, Response} from "express";
import Theater from "../models/Theater";
import {theaterSchema} from "../utils/zodSchema";
import {th} from "zod/v4/locales/index.cjs";

// Get Theater
export const getTheaters = async (ree: Request, res: Response) => {
  try {
    const theaters = await Theater.find();

    return res.json({
      data: theaters,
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

// Get Genre Detail
export const getTheaterDetail = async (req: Request, res: Response) => {
  try {
    const {id} = req.params;
    const theater = await Theater.findById(id);

    return res.json({
      data: theater,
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

// Create Theater
export const postTheater = async (req: Request, res: Response) => {
  try {
    const body = theaterSchema.parse(req.body);

    const theater = new Theater({
      name: body.name,
      city: body.city,
    });
    const newData = await theater.save();

    return res.json({
      message: "Success create data",
      data: newData,
      status: "Success",
    });
  } catch (error) {
    return res.status(500).json({
      data: null,
      message: "failed to create data",
      status: "Failed",
    });
  }
};

// Update Theater
export const putTheater = async (req: Request, res: Response) => {
  try {
    const {id} = req.params;

    const body = theaterSchema.parse(req.body);

    await Theater.findByIdAndUpdate(id, {
      name: body.name,
      city: body.city,
    });

    const updateData = await Theater.findById(id);
    return res.json({
      message: "Success update data",
      data: updateData,
      status: "Success",
    });
  } catch (error) {
    return res.status(500).json({
      data: null,
      message: "failed to create data",
      status: "Failed",
    });
  }
};

// Delete Theater
export const deleteTheater = async (req: Request, res: Response) => {
  try {
    const {id} = req.params;
    const deleteData = await Theater.findById(id);
    await Theater.findByIdAndDelete(id);

    return res.json({
      message: "Success delete data",
      data: deleteData,
      status: "Success",
    });
  } catch (error) {
    return res.status(500).json({
      data: null,
      message: "failed to delete data",
      status: "Failed",
    });
  }
};
