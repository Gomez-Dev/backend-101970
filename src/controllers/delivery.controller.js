import DeliveryService from "../services/delivery.service.js";
import UploadService from "../services/upload.service.js";

class DeliveryController {
  constructor() {
    this.deliveryService = new DeliveryService();
    this.uploadService = new UploadService();
  }

  getAll = async (req, res, next) => {
    try {
      const requestedPage = Number.parseInt(req.query.page, 10);
      const requestedLimit = Number.parseInt(req.query.limit, 10);

      const page =
        Number.isInteger(requestedPage) && requestedPage > 0
          ? requestedPage
          : 1;

      const limit =
        Number.isInteger(requestedLimit) && requestedLimit > 0
          ? Math.min(requestedLimit, 100)
          : 10;

      const result = await this.deliveryService.getAll(page, limit);

      return res.status(200).json({
        status: "success",
        payload: result.deliveries,
        pagination: {
          total: result.total,
          page: result.page,
          limit: result.limit,
          totalPages: result.totalPages,
        },
      });
    } catch (error) {
      return next(error);
    }
  };

  create = async (req, res, next) => {
    try {
      const delivery = await this.deliveryService.create(req.body);

      return res.status(201).json({
        status: "success",
        payload: delivery,
      });
    } catch (error) {
      return next(error);
    }
  };

  uploadReceipt = async (req, res, next) => {
    try {
      const delivery = await this.uploadService.uploadDeliveryReceipt(
        req.params.id,
        req.file,
      );

      return res.status(200).json({
        status: "success",
        message: "Comprobante cargado correctamente",
        payload: delivery,
      });
    } catch (error) {
      return next(error);
    }
  };
}

export default DeliveryController;
