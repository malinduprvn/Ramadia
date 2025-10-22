import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import MenuItem from "../models/MenuItem.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const router = express.Router();

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../uploads/'));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'menu-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  // Accept images only
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed!'), false);
  }
};

const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

router.get("/", async (req, res) => {
  try {
    const items = await MenuItem.find();
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get items by category
router.get("/category/:category", async (req, res) => {
  try {
    const items = await MenuItem.find({ category: req.params.category });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", upload.single('image'), async (req, res) => {
  try {
    const itemData = {
      name: req.body.name,
      category: req.body.category,
      price: parseFloat(req.body.price),
      description: req.body.description,
      available: req.body.available === 'true' || req.body.available === true
    };

    // If image file was uploaded, save the path
    if (req.file) {
      itemData.image = `/uploads/${req.file.filename}`;
    } else if (req.body.imageText) {
      // If no file but text/emoji provided
      itemData.image = req.body.imageText;
    }

    const item = new MenuItem(itemData);
    await item.save();
    res.json({
      message: "Menu item added successfully",
      item: item
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put("/:id", upload.single('image'), async (req, res) => {
  try {
    const updateData = {
      name: req.body.name,
      category: req.body.category,
      price: parseFloat(req.body.price),
      description: req.body.description,
      available: req.body.available === 'true' || req.body.available === true
    };

    // If new image file was uploaded, update the path
    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    } else if (req.body.imageText) {
      // If no file but text/emoji provided
      updateData.image = req.body.imageText;
    }
    // If neither, keep existing image (don't update)

    const updated = await MenuItem.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Item deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
