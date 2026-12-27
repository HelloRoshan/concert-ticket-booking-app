
import type { Request, Response, NextFunction } from "express";

import {
  createBooking,
  BookingError,
} from "../services/booking.service";

export async function postBooking(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const booking = await createBooking(req.body);

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: booking,
    });
  } catch (error) {
    if (error instanceof BookingError) {
      res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
      return;
    }

    next(error);
  }
}
