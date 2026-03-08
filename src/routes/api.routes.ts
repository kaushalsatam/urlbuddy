import express from "express";
import { getAllUrl, insertUrl, redirect } from "../controllers/api.controllers";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    message: "Wassup",
  });
});

router.post("/short", async (req, res) => {
  await insertUrl(req, res);
});

router.get("/:endpoint", (req, res) => {
  redirect(req, res, req.params.endpoint);
});

export default router;
