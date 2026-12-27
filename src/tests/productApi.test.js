import { describe, expect, it, vi } from "vitest";
import { productMockApi } from "../../vite.config.js";

function createApiRequest(url, method = "GET") {
  let middleware;
  productMockApi().configureServer({ middlewares: { use: (handler) => { middleware = handler; } } });

  return new Promise((resolve) => {
    const response = {
      writeHead(statusCode, headers) {
        this.statusCode = statusCode;
        this.headers = headers;
      },
      end(body) {
        resolve({ statusCode: this.statusCode, headers: this.headers, body: JSON.parse(body) });
      },
    };
    middleware({ url, method }, response, vi.fn());
  });
}

describe("local product mock API", () => {
  it("returns a product collection from the JSON data source", async () => {
    const response = await createApiRequest("/api/products");
    expect(response.statusCode).toBe(200);
    expect(response.headers["Content-Type"]).toContain("application/json");
    expect(response.body.length).toBeGreaterThan(8);
  });

  it("returns a single product by id", async () => {
    const response = await createApiRequest("/api/products/1");
    expect(response.statusCode).toBe(200);
    expect(response.body.name).toBe("Ноутбук Air");
  });

  it("returns 404 for a missing product and rejects unsupported methods", async () => {
    const missing = await createApiRequest("/api/products/999999");
    const unsupported = await createApiRequest("/api/products", "POST");
    expect(missing.statusCode).toBe(404);
    expect(unsupported.statusCode).toBe(405);
  });
});
