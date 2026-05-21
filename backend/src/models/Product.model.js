// models/Product.js

import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    category: {
      type: String,
      required: true,
      enum: ['textbooks', 'electronics', 'cycles'] // <--- LOOK AT THESE EXACT WORDS
    },

    condition: {
      type: String,
      enum: ["New", "Good", "Used"],
      required: true,
    },

    listingType: {
      type: String,
      required: true,
       enum: ['sell', 'rent'] // <--- LOOK AT THESE EXACT WORDS
    },

    images: [
      {
        type: String,
      },
    ],

    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    status: {
      type: String,
      enum: ["Available", "Sold"],
      default: "Available",
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;