import Product from "../models/Product.model.js";

// @desc    Create a new product listing
// @route   POST /api/products
// @access  Private
export const createProduct = async (req, res) => {
  try {
    const { title, description, price, category, condition, listingType, images } = req.body;

    const product = await Product.create({
      title,
      description,
      price,
      category,
      condition,
      listingType,
      images,
      seller: req.user._id,
    });

    return res.status(201).json(product);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Get all available product listings
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res) => {
  try {
    // Find all available products and pull in the seller's name/email automatically
    const products = await Product.find({ status: "Available" })
      .populate("seller", "name email")
      .sort({ createdAt: -1 }); // Newest items first

    return res.json(products);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single product details
// @route   GET /api/products/:id
// @access  Public
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("seller", "name email");

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.json(product);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a product listing
// @route   DELETE /api/products/:id
// @access  Private
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // SECURITY CHECK: Ensure the logged-in user actually owns this product
    if (product.seller.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized to delete this listing" });
    }

    await product.deleteOne();
    return res.json({ message: "Product removed successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};