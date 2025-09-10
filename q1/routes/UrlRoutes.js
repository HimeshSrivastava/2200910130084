import express from "express";
import { createShortUrl, getUrlStats } from "../controllers/UrlController.js";

const router = express.Router();

router.post("/shorten", createShortUrl);
router.get("/stats/:code", getUrlStats);

export default router;
