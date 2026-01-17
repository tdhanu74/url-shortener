import express from "express";
import { rateLimit } from "express-rate-limit";
import { prisma } from "./util/client";
import { getCounter } from "./util/counter";
import route from "./controller/route";
import dotenv from "dotenv";

dotenv.config({ path: ".env" });

getCounter();

const app = express();
const limiter = new rateLimit({
  windowMs: 1 * 60 * 1000,
  limit: 20,
  legacyHeaders: false,
  standardHeaders: "draft-8",
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(limiter);

app.use(route);

app.listen(process.env.PORT, () => {
  console.log("Starting on port:", process.env.PORT);
});
