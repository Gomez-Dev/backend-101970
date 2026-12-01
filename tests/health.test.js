import { expect } from "chai";
import request from "supertest";
import app from "../src/app.js";

describe("Pruebas funcionales de Health Check", () => {
  it("Debe devolver el estado correcto de la API", async () => {
    const response = await request(app).get("/health");

    expect(response.status).to.equal(200);
    expect(response.body.status).to.equal("ok");
    expect(response.body.environment).to.equal("test");
    expect(response.body.uptime).to.be.a("number");
    expect(response.body.uptime).to.be.at.least(0);
    expect(response.body.timestamp).to.be.a("string");
    expect(Date.parse(response.body.timestamp)).not.to.be.NaN;
  });
});
