import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { defineConfig } from "vite";

export function productMockApi() {
  const productsFile = resolve(process.cwd(), "public", "data-products.json");
  async function handleRequest(request, response, next) {
    const pathname = new URL(request.url, "http://localhost").pathname;
    const match = pathname.match(/^\/api\/products(?:\/(\d+))?\/?$/);
    if (!match) return next();

    if (request.method !== "GET") {
      response.writeHead(405, { "Content-Type": "application/json; charset=utf-8", Allow: "GET" });
      response.end(JSON.stringify({ message: "Method not allowed" }));
      return;
    }

    try {
      const products = JSON.parse(await readFile(productsFile, "utf8"));
      const product = match[1] ? products.find((item) => String(item.id) === match[1]) : products;
      if (match[1] && !product) {
        response.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
        response.end(JSON.stringify({ message: "Product not found" }));
        return;
      }

      response.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
      response.end(JSON.stringify(product));
    } catch {
      response.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
      response.end(JSON.stringify({ message: "Product data is unavailable" }));
    }
  }

  return {
    name: "shopease-local-product-api",
    configureServer(server) {
      server.middlewares.use((request, response, next) => void handleRequest(request, response, next));
    },
    configurePreviewServer(server) {
      server.middlewares.use((request, response, next) => void handleRequest(request, response, next));
    },
  };
}

export default defineConfig({ plugins: [productMockApi()] });
