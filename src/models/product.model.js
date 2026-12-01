import mongoose from "mongoose";
import { PRODUCT_STATUS } from "../constants/index.js";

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

    stock: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: Object.values(PRODUCT_STATUS),
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// Índice parcial para optimizar el listado de productos disponibles.
productSchema.index(
  { createdAt: -1, _id: -1 },
  {
    partialFilterExpression: {
      stock: { $gt: 0 },
    },
  },
);

productSchema.index({ createdAt: -1, _id: -1 });

const Product = mongoose.model("Product", productSchema);

export default Product;
