const BASE_URL = "https://691a9b0d2d8d7855756f63f5.mockapi.io/products";

export const createProduct = async (product) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(product),
  });

  if (!res.ok) {
    throw new Error("No se pudo crear el producto");
  }

  const data = await res.json();
  return data;
};

export const getProducts = async (category) => {
  let url = BASE_URL;
  if (category) {
    url = `${BASE_URL}?category=${category}`;
  }
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("No se pudieron obtener los productos");
  }
  const data = await res.json();
  return data;
}