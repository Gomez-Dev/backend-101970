import Delivery from "../models/delivery.model.js";

class DeliveryRepository {
  async create(data) {
    return await Delivery.create(data);
  }

  async getAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [deliveries, total] = await Promise.all([
      Delivery.find()
        .select("-__v")
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit),
      Delivery.countDocuments(),
    ]);

    return {
      deliveries,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getById(id) {
    return await Delivery.findById(id).select("-__v");
  }

  async addReceipt(id, receiptData) {
    return await Delivery.findByIdAndUpdate(
      id,
      { $push: { receipts: receiptData } },
      {
        returnDocument: "after",
        runValidators: true,
      },
    ).select("-__v");
  }
}

export default DeliveryRepository;
