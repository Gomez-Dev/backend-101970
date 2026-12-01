import UserService from "../services/user.service.js";
import UploadService from "../services/upload.service.js";

class UserController {
  constructor() {
    this.userService = new UserService();
    this.uploadService = new UploadService();
  }

  getUsers = async (req, res) => {
    const requestedPage = Number.parseInt(req.query.page, 10);
    const requestedLimit = Number.parseInt(req.query.limit, 10);

    const page =
      Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

    const limit =
      Number.isInteger(requestedLimit) && requestedLimit > 0
        ? Math.min(requestedLimit, 100)
        : 10;

    const result = await this.userService.getAll(page, limit);

    res.status(200).json({
      status: "success",
      payload: result.users,
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages,
      },
    });
  };

  getUserById = async (req, res) => {
    const user = await this.userService.getById(req.params.id);

    res.status(200).json({
      status: "success",
      payload: user,
    });
  };

  createUser = async (req, res) => {
    const user = await this.userService.create(req.body);

    res.status(201).json({
      status: "success",
      payload: user,
    });
  };

  updateUser = async (req, res) => {
    const user = await this.userService.update(req.params.id, req.body);

    res.status(200).json({
      status: "success",
      payload: user,
    });
  };

  deleteUser = async (req, res) => {
    const user = await this.userService.delete(req.params.id);

    res.status(200).json({
      status: "success",
      payload: user,
    });
  };

  uploadDocument = async (req, res) => {
    const user = await this.uploadService.uploadUserDocument(
      req.params.id,
      req.file,
      req.body.documentType,
    );

    res.status(200).json({
      status: "success",
      message: "Documento cargado correctamente",
      payload: user,
    });
  };
}

export default UserController;
