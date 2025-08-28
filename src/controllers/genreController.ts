import type {Request, Response} from "express";
import Genre from "../models/Genre";
import {genreSchema} from "../utils/zodSchema";

// Get Genre
export const getGenres = async (req: Request, res: Response) => {
  try {
    const genres = await Genre.find();

    return res.json({
      data: genres,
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
export const getGenresDetail = async (req: Request, res: Response) => {
  try {
    const {id} = req.params;
    const genre = await Genre.findById(id);

    return res.json({
      data: genre,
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

// Create Genre
export const postGenre = async (req: Request, res: Response) => {
  try {
    const body = genreSchema.parse(req.body);

    const genre = new Genre({
      name: body.name,
    });
    const newData = await genre.save();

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

// Update Genre
export const putGenre = async (req: Request, res: Response) => {
  try {
    const {id} = req.params;

    const body = genreSchema.parse(req.body);

    await Genre.findByIdAndUpdate(id, {
      name: body.name,
    });

    const updateData = await Genre.findById(id);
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

// Delete Genre
export const deleteGenre = async (req: Request, res: Response) => {
  try {
    const {id} = req.params;
    const deleteData = await Genre.findById(id);
    await Genre.findByIdAndDelete(id);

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
