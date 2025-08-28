import {Request, Response} from "express";
import Movie from "../models/Movie";
import Genre from "../models/Genre";
import Transaction from "../models/Transaction";
import Theater from "../models/Theater";
import {CustomRequest} from "../types/Request";
import TransactionSeat from "../models/TransactionSeat";

export const getMovies = async (req: Request, res: Response) => {
  try {
    const data = await Movie.find()
      .select("title thumbnail")
      .populate({
        path: "genre",
        select: "name -_id",
      })
      .limit(3);

    return res.json({
      data: data,
      message: "Success get data",
      status: "Success",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get data",
      data: null,
      status: "Failed",
    });
  }
};

export const getGenre = async (req: Request, res: Response) => {
  try {
    const genres = await Genre.find().select("name").limit(3);

    return res.json({
      data: genres,
      message: "Success get data",
      status: "Success",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get data",
      data: null,
      status: "Failed",
    });
  }
};

export const getMovieDetail = async (req: Request, res: Response) => {
  try {
    const {id} = req.params;
    const seats = [];

    for (let i = 0; i < 5; i++) {
      seats.push({
        seat: `A${i + 1}`,
        isBooked: false,
      });
    }

    for (let i = 0; i < 5; i++) {
      seats.push({
        seat: `B${i + 1}`,
        isBooked: false,
      });
    }

    for (let i = 0; i < 5; i++) {
      seats.push({
        seat: `C${i + 1}`,
        isBooked: false,
      });
    }

    for (let i = 0; i < 5; i++) {
      seats.push({
        seat: `D${i + 1}`,
        isBooked: false,
      });
    }

    for (let i = 0; i < 5; i++) {
      seats.push({
        seat: `E${i + 1}`,
        isBooked: false,
      });
    }

    for (let i = 0; i < 5; i++) {
      seats.push({
        seat: `F${i + 1}`,
        isBooked: false,
      });
    }

    for (let i = 0; i < 5; i++) {
      seats.push({
        seat: `G${i + 1}`,
        isBooked: false,
      });
    }

    for (let i = 0; i < 5; i++) {
      seats.push({
        seat: `H${i + 1}`,
        isBooked: false,
      });
    }

    const movie = await Movie.findById(id)
      .populate({
        path: "theaters",
        select: "name city",
      })
      .populate({
        path: "genre",
        select: "name -_id",
      });
    return res.json({
      data: {
        ...movie?.toJSON(),
        seats,
        times: ["10:30", "12:30", "15:30", "18:30", "21:30"],
      },
      message: "Success get data",
      status: "Success",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get data",
      data: null,
      status: "Failed",
    });
  }
};

export const getAvailableSeats = async (req: CustomRequest, res: Response) => {
  try {
    const {movieId} = req.params;
    const {date} = req.query;

    const bookedSeats = await TransactionSeat.find().populate({
      path: "transaction",
      match: {movie: movieId, date},
      select: "_id",
    });

    const takenSeats = bookedSeats
      .filter((s) => s.transaction)
      .map((s) => s.seat);

    // Misal list kursi statis / dari Theater
    const allSeats = ["A1", "A2", "A3", "A4", "B1", "B2", "B3", "B4"];

    const result = allSeats.map((seat) => ({
      seat,
      isBooked: takenSeats.includes(seat),
    }));

    return res.json({
      status: "Success",
      message: "Seats fetched",
      data: result,
    });
  } catch (error: any) {
    console.error("getAvailableSeats error:", error);
    return res.status(500).json({
      status: "Failed",
      message: error.message || "Failed to get data",
      data: null,
    });
  }
};

export const getMovieFilter = async (req: Request, res: Response) => {
  try {
    const {genreId} = req.params;
    const {city, theaters, availbility} = req.query;

    let fillterQuery: any = {};

    if (genreId) {
      fillterQuery = {
        ...fillterQuery,
        genre: genreId,
      };
    }

    if (city) {
      const theaters_lists = await Theater.find({
        city: city,
      });

      const theaterIds = theaters_lists.map((the) => the.id);

      fillterQuery = {
        ...fillterQuery,
        theaters: {$in: [...theaterIds]},
      };
    }

    if (theaters) {
      const theaterIds2 = theaters as string[];

      fillterQuery = {
        ...fillterQuery,
        theaters: {$in: [...(fillterQuery?.theaters.$in ?? []), theaterIds2]},
      };
    }

    if (availbility === "true") {
      fillterQuery = {
        ...fillterQuery,
        available: true,
      };
    }

    const data = await Movie.find({
      ...fillterQuery,
    })
      .select("title genre thumbnail")
      .populate({
        path: "genre",
        select: "name",
      });

    const allData = await Movie.find()
      .select("title genre theaters thumbnail")
      .populate({
        path: "genre",
        select: "name",
      })
      .populate({
        path: "theaters",
        select: "city",
      });

    return res.json({
      status: true,
      message: "Success get data",
      data: {
        fillterMovies: data,
        allMovies: allData,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get data",
      data: null,
      status: "Failed",
    });
  }
};
