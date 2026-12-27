
import { Router } from "express";
import { postBooking } from "../controllers/booking.controller";

const router = Router();

router.post("/", postBooking);

export default router;
