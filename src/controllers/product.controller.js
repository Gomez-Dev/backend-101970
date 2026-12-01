import ProductService from "../services/product.service.js";

class ProductController {
  constructor() {
    this.productService = new ProductService();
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

    const result = await this.productService.getAllProducts(page, limit);

    res.status(200).json({
      status: "success",
      payload: result.products,
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages,
      },
    });
  };

  getById = async (req, res) => {
    const { id } = req.params;

    const product = await this.productService.getProductById(id);

    res.status(200).json({
      status: "success",
      payload: product,
    });
  };

  create = async (req, res) => {
    const product = await this.productService.createProduct(req.body);

    res.status(201).json({
      status: "success",
      payload: product,
    });
  };

  update = async (req, res) => {
    const { id } = req.params;

    const product = await this.productService.updateProduct(id, req.body);

    res.status(200).json({
      status: "success",
      payload: product,
    });
  };

  delete = async (req, res) => {
    const { id } = req.params;

    const product = await this.productService.deleteProduct(id);

    res.status(200).json({
      status: "success",
      payload: product,
    });
  };
}

export default ProductController;
