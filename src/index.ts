import express from "express";
import { prisma } from "./util/client";
import { getCounter } from "./util/counter";
import route from "./controller/route";
import dotenv from "dotenv";

dotenv.config({ path: ".env" });

getCounter();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(route);

app.listen(process.env.PORT, () => {
  console.log("Starting on port:", process.env.PORT);
});
