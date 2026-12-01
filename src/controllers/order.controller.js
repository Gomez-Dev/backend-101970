import OrderService from "../services/order.service.js";

class OrderController {
  constructor() {
    this.orderService = new OrderService();
  }

  getAll = async (req, res) => {
    const requestedPage = Number.parseInt(req.query.page, 10);
    const requestedLimit = Number.parseInt(req.query.limit, 10);

    const page =
      Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

    const limit =
      Number.isInteger(requestedLimit) && requestedLimit > 0
        ? Math.min(requestedLimit, 100)
        : 10;

    const result = await this.orderService.getAll(page, limit);

    res.status(200).json({
      status: "success",
      payload: result.orders,
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages,
      },
    });
  };

  getById = async (req, res) => {
    const order = await this.orderService.getById(req.params.id);

    res.status(200).json({
      status: "success",
      payload: order,
    });
  };

  create = async (req, res) => {
    const order = await this.orderService.create(req.body);

    res.status(201).json({
      status: "success",
      payload: order,
    });
  };

  update = async (req, res) => {
    const order = await this.orderService.update(req.params.id, req.body);

    res.status(200).json({
      status: "success",
      payload: order,
    });
  };
}

export default OrderController;
