import axios from "axios";

export async function getData() {
  try {
    const res = await axios.get("https://dummyjson.com/products");
    return res.data.products;
  } catch (err) {
    console.error("Error fetching products:", err);
    return [];
  }
}

export async function getProduct(id) {
  try {
    const res = await axios.get(`https://dummyjson.com/products/${id}`);
    return res.data;
  } catch (err) {
    console.error("Error fetching product:", err);
    return null;
  }
}
