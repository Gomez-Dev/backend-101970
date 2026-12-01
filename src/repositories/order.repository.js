import Order from "../models/order.model.js";

class OrderRepository {
  async create(data) {
    return await Order.create(data);
  }

  async getAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [orders, total] = await Promise.all([
      Order.find()
        .select("-__v")
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit),
      Order.countDocuments(),
    ]);

    return {
      orders,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getById(id) {
    return await Order.findById(id).select("-__v");
  }

  async update(id, data) {
    return await Order.findByIdAndUpdate(id, data, {
      returnDocument: "after",
      runValidators: true,
    }).select("-__v");
  }
}

export default OrderRepository;
