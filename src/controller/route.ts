import express from "express";
import { shorten, resolve } from "../service/service";

const route = express.Router();

route.get("/:path", async (req, res) => {
  try {
    const url = await resolve(req.params.path);
    console.log(url);
    res.status(200).send({ url });
  } catch (e) {
    if (e.code == "ERR_NOT_FOUND") {
      res.status(404).send("URL not found");
    } else {
      res.status(500).send(e.message);
    }
  }
});

route.post("/shorten", async (req, res) => {
  try {
    const shortened_url = await shorten(req.body.url);
    res.status(201).send({
      id: shortened_url,
    });
  } catch (e) {
    res.status(500).send(e.message);
  }
});

export default route;
