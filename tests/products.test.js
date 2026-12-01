import { expect } from "chai";
import request from "supertest";
import app from "../src/app.js";

const createProduct = async (overrides = {}) => {
  return request(app)
    .post("/api/products")
    .send({
      title: "Mouse Gamer",
      description: "Mouse gamer RGB",
      price: 25000,
      stock: 10,
      ...overrides,
    });
};

describe("Pruebas funcionales de Products", () => {
  it("Debe crear un producto correctamente", async () => {
    const response = await createProduct();

    expect(response.status).to.equal(201);
    expect(response.body.status).to.equal("success");
    expect(response.body.payload).to.have.property("_id");
    expect(response.body.payload.title).to.equal("Mouse Gamer");
  });

  it("Debe obtener el listado de productos con paginación predeterminada", async () => {
    await createProduct();

    const response = await request(app).get("/api/products");

    expect(response.status).to.equal(200);
    expect(response.body.status).to.equal("success");
    expect(response.body.payload).to.be.an("array");
    expect(response.body.payload).to.have.lengthOf(1);

    expect(response.body.pagination).to.deep.equal({
      total: 1,
      page: 1,
      limit: 10,
      totalPages: 1,
    });
  });

  it("Debe obtener una página de productos respetando el límite solicitado", async () => {
    await createProduct();
    await createProduct({ title: "Teclado Mecánico" });
    await createProduct({ title: "Auriculares Gamer" });

    const response = await request(app).get("/api/products?page=1&limit=2");

    expect(response.status).to.equal(200);
    expect(response.body.payload).to.have.lengthOf(2);
    expect(response.body.pagination).to.deep.equal({
      total: 3,
      page: 1,
      limit: 2,
      totalPages: 2,
    });
  });

  it("Debe obtener correctamente la segunda página de productos", async () => {
    await createProduct();
    await createProduct({ title: "Teclado Mecánico" });
    await createProduct({ title: "Auriculares Gamer" });

    const response = await request(app).get("/api/products?page=2&limit=2");

    expect(response.status).to.equal(200);
    expect(response.body.payload).to.have.lengthOf(1);
    expect(response.body.pagination).to.deep.equal({
      total: 3,
      page: 2,
      limit: 2,
      totalPages: 2,
    });
  });

  it("Debe utilizar los valores predeterminados cuando los parámetros son inválidos", async () => {
    await createProduct();

    const response = await request(app).get("/api/products?page=-1&limit=abc");

    expect(response.status).to.equal(200);
    expect(response.body.pagination.page).to.equal(1);
    expect(response.body.pagination.limit).to.equal(10);
  });

  it("No debe permitir un límite superior a 100 productos", async () => {
    const response = await request(app).get("/api/products?page=1&limit=500");

    expect(response.status).to.equal(200);
    expect(response.body.pagination.limit).to.equal(100);
  });

  it("No debe incluir productos sin stock en el listado ni en el total", async () => {
    await createProduct({ title: "Producto disponible", stock: 5 });
    await createProduct({ title: "Producto agotado", stock: 0 });

    const response = await request(app).get("/api/products");

    expect(response.status).to.equal(200);
    expect(response.body.payload).to.have.lengthOf(1);
    expect(response.body.payload[0].title).to.equal("Producto disponible");
    expect(response.body.pagination.total).to.equal(1);
  });

  it("Debe obtener un producto por su ID", async () => {
    const createdProduct = await createProduct();
    const productId = createdProduct.body.payload._id;

    const response = await request(app).get(`/api/products/${productId}`);

    expect(response.status).to.equal(200);
    expect(response.body.status).to.equal("success");
    expect(response.body.payload._id).to.equal(productId);
  });

  it("Debe actualizar un producto correctamente", async () => {
    const createdProduct = await createProduct();
    const productId = createdProduct.body.payload._id;

    const response = await request(app).put(`/api/products/${productId}`).send({
      title: "Mouse Gamer Actualizado",
      description: "Mouse actualizado",
      price: 30000,
      stock: 15,
    });

    expect(response.status).to.equal(200);
    expect(response.body.status).to.equal("success");
    expect(response.body.payload.title).to.equal("Mouse Gamer Actualizado");
    expect(response.body.payload.stock).to.equal(15);
  });

  it("Debe eliminar un producto correctamente", async () => {
    const createdProduct = await createProduct();
    const productId = createdProduct.body.payload._id;

    const response = await request(app).delete(`/api/products/${productId}`);

    expect(response.status).to.equal(200);
    expect(response.body.status).to.equal("success");
    expect(response.body.payload._id).to.equal(productId);
  });
});
