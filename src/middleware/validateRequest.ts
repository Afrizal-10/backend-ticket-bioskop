import type {NextFunction, Request, Response} from "express";
import type z from "zod";
import {ZodError} from "zod";

export const validateRequest =
  (schema: z.ZodObject<any>) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessages = error.issues.map((error) => error.message);
        console.log(error);

        return res.status(500).json({
          error: "Invalid request",
          details: errorMessages,
        });
      }

      return res.status(500).json({error: "Internal server error"});
    }
  };
