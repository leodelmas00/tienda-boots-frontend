// src/services/productosService.js
const BASE = import.meta.env.VITE_API_URL || "http://localhost:3001/api";


export async function getProductos(filtros = {}) {
  const params = new URLSearchParams();
  if (filtros.busqueda) params.append("busqueda", filtros.busqueda);
  if (filtros.color)    params.append("color",    filtros.color);
  if (filtros.talla)    params.append("talla",    filtros.talla);
  if (filtros.precioMin) params.append("precioMin", filtros.precioMin);
  if (filtros.precioMax) params.append("precioMax", filtros.precioMax);

  const res = await fetch(`${BASE}/productos?${params.toString()}`, {credentials: "include"});
  if (!res.ok) throw new Error("Error al obtener productos");
  const json = await res.json();
  return json.data;
}

export async function getProducto(id) {
  const res = await fetch(`${BASE}/productos/${id}`, {credentials: "include"});
  if (!res.ok) throw new Error("Producto no encontrado");
  const json = await res.json();
  return json.data;
}