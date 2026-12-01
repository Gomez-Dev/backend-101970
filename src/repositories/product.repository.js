import Product from "../models/product.model.js";

class ProductRepository {
  async getAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const filter = { stock: { $gt: 0 } };

    const [products, total] = await Promise.all([
      Product.find(filter)
        .select("-__v")
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit),
      Product.countDocuments(filter),
    ]);

    return {
      products,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getById(id) {
    return await Product.findById(id).select("-__v");
  }

  async create(data) {
    return await Product.create(data);
  }

  async update(id, data) {
    return await Product.findByIdAndUpdate(id, data, {
      returnDocument: "after",
      runValidators: true,
    }).select("-__v");
  }

  async delete(id) {
    return await Product.findByIdAndDelete(id);
  }
}

export default ProductRepository;
