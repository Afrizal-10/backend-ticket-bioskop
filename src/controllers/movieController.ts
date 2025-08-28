import {Request, Response} from "express";
import Movie from "../models/Movie";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

export const getMovies = async (req: Request, res: Response) => {
  try {
    const movies = await Movie.find()
      .populate("genre", "_id name")
      .populate("theaters", "_id name");

    const movieResponse = movies.map((movie) => ({
      ...movie.toObject(),
      thumbnailUrl: `${BASE_URL}/uploads/thumbnails/${movie.thumbnail}`,
    }));

    res.json({
      status: "Success",
      data: movieResponse,
    });
  } catch (error) {
    res.status(500).json({status: "Failed", message: "Failed to get movies"});
  }
};

export const getMovieDetail = async (req: Request, res: Response) => {
  try {
    const movie = await Movie.findById(req.params.id)
      .populate("genre", "_id name")
      .populate("theaters", "_id name");

    if (!movie) {
      return res
        .status(404)
        .json({status: "Failed", message: "Movie not found"});
    }

    res.json({
      status: "Success",
      data: {
        ...movie.toObject(),
        thumbnailUrl: `${BASE_URL}/uploads/thumbnails/${movie.thumbnail}`,
      },
    });
  } catch (error) {
    res.status(500).json({status: "Failed", message: "Failed to get movie"});
  }
};

export const createMovie = async (req: Request, res: Response) => {
  try {
    const {title, genre, theaters, available, description, price, bonus} =
      req.body;

    const movie = new Movie({
      title,
      genre,
      theaters,
      available,
      description,
      price,
      bonus,
      thumbnail: req.file?.filename,
    });

    await movie.save();

    res.status(200).json({
      status: "Success",
      data: {
        ...movie.toObject(),
        thumbnailUrl: `${BASE_URL}/uploads/thumbnails/${movie.thumbnail}`,
      },
    });
  } catch (error) {
    res.status(500).json({status: "Failed", message: "Failed to create movie"});
  }
};

export const updateMovie = async (req: Request, res: Response) => {
  try {
    const {title, genre, theaters, available, description, price, bonus} =
      req.body;

    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res
        .status(404)
        .json({status: "Failed", message: "Movie not found"});
    }

    movie.title = title ?? movie.title;
    movie.genre = genre ?? movie.genre;
    movie.theaters = theaters ?? movie.theaters;
    movie.available = available ?? movie.available;
    movie.description = description ?? movie.description;
    movie.price = price ?? movie.price;
    movie.bonus = bonus ?? movie.bonus;

    if (req.file) {
      movie.thumbnail = req.file.filename;
    }

    await movie.save();

    res.json({
      status: "Success",
      data: {
        ...movie.toObject(),
        thumbnailUrl: `${BASE_URL}/uploads/thumbnails/${movie.thumbnail}`,
      },
    });
  } catch (error) {
    res.status(500).json({status: "Failed", message: "Failed to update movie"});
  }
};

export const deleteMovie = async (req: Request, res: Response) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    if (!movie) {
      return res
        .status(404)
        .json({status: "Failed", message: "Movie not found"});
    }

    res.json({status: "Success", message: "Movie deleted successfully"});
  } catch (error) {
    res.status(500).json({status: "Failed", message: "Failed to delete movie"});
  }
};
