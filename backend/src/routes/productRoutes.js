import express from "express";
import { 
  createProduct, 
  getProducts, 
  getProductById, 
  deleteProduct 
} from "../controllers/productController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Base route: /api/products
router.route("/")
  .get(getProducts)
  .post(protect, createProduct);

// Parameterized route: /api/products/:id
router.route("/:id")
  .get(getProductById)
  .delete(protect, deleteProduct); // Protected so users can't delete random items

export default router;