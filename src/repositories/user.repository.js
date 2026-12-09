import User from "../models/user.model.js";

class UserRepository {
  async getAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      User.find()
        .select("-password -__v")
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit),
      User.countDocuments(),
    ]);

    return {
      users,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getById(id) {
    return await User.findById(id).select("-password -__v");
  }

  async getByEmail(email) {
    return await User.findOne({ email });
  }

  async create(data) {
    const user = await User.create(data);

    return await User.findById(user._id).select("-password -__v");
  }

  async update(id, data) {
    return await User.findByIdAndUpdate(id, data, {
      returnDocument: "after",
      runValidators: true,
    }).select("-password -__v");
  }

  async delete(id) {
    const user = await User.findByIdAndDelete(id);

    if (!user) return null;

    const userData = user.toObject();
    delete userData.password;
    delete userData.__v;

    return userData;
  }

  async addDocument(id, documentData) {
    return await User.findByIdAndUpdate(
      id,
      { $push: { documents: documentData } },
      {
        returnDocument: "after",
        runValidators: true,
      },
    ).select("-password -__v");
  }
}

export default UserRepository;
