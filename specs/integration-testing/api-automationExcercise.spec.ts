import { test } from "@playwright/test";

test.describe("API - Automation Excersice", () => {
  test("Obtener lista de productos", async ({ request }) => {
    const response = await request.get(
      "https://automationexercise.com/api/productsList"
    );
    await test.expect(response.status()).toBe(200);

    const body = await response.json();
    console.log(body);
  });

  test("Hacer metodo post no soportado", async ({ request }) => {
    const response = await request.post(
      "https://automationexercise.com/api/productsList"
    );

    await test.expect(response.status()).toBe(200);

    const body = await response.json();
    console.log(body);
  });

  test("Obtener todas las marcas", async ({ request }) => {
    const response = await request.get(
      "https://automationexercise.com/api/brandsList"
    );

    await test.expect(response.status()).toBe(200);

    const body = await response.json();
    const brands = body.brands;
    console.log(brands);
  });

  test("Hacer un metodo put no soportado", async ({ request }) => {
    const response = await request.put(
      "https://automationexercise.com/api/brandsList"
    );
    await test.expect(response.status()).toBe(200);

    const body = await response.json();
    console.log(body);
  });

  test("Buscar un producto", async ({ request }) => {
    const response = await request.post(
      "https://automationexercise.com/api/searchProduct",
      {
        form: {
          search_product: "shirt",
        },
      }
    );

    await test.expect(response.status()).toBe(200);
    const body = await response.json();
    console.log(body);
  });

  test("Buscar producto erroneamente ", async ({ request }) => {
    const response = await request.post(
      "https://automationexercise.com/api/searchProduct",
      {}
    );
    await test.expect(response.status()).toBe(200);
    const body = await response.json();
    console.log(body);
  });

  test("Verificar usuario", async ({ request }) => {
    const response = await request.post(
      "https://automationexercise.com/api/verifyLogin",
      {
        form: {
          email: process.env.EMAIL ?? "",
          password: process.env.PASSWORD ?? "",
        },
      }
    );

    console.log(await response.json());
  });
});
