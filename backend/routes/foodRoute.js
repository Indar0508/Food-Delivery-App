import express from "express";
import multer from "multer";
import { addFood } from "../controllers/foodController.js";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// POST route
router.post("/add", upload.single("image"), addFood);

export default router;
