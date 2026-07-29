const BASE = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

// ===================== PRODUCTOS =====================

export async function getProductos(filtros = {}) {
  const params = new URLSearchParams();
  if (filtros.busqueda) params.append("busqueda", filtros.busqueda);
  if (filtros.color) params.append("color", filtros.color);
  if (filtros.talla) params.append("talla", filtros.talla);
  if (filtros.precioMin) params.append("precioMin", filtros.precioMin);
  if (filtros.precioMax) params.append("precioMax", filtros.precioMax);

  const res = await fetch(`${BASE}/productos?${params.toString()}`, { credentials: "include" });
  if (!res.ok) throw new Error("Error al obtener productos");
  const json = await res.json();
  return json.data;
}

export async function createProducto(producto) {
  const res = await fetch(`${BASE}/productos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(producto),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message ?? "Error al crear producto");
  return json;
}

export async function updateProducto(id, producto) {
  const res = await fetch(`${BASE}/productos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(producto),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message ?? "Error al actualizar producto");
  return json;
}

export async function deleteProducto(id) {
  const res = await fetch(`${BASE}/productos/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message ?? "Error al eliminar producto");
  return json;
}

// ===================== PEDIDOS =====================

export async function getAllPedidos() {
  const res = await fetch(`${BASE}/pedidos/admin`, { credentials: "include" });
  if (!res.ok) throw new Error("Error al obtener pedidos");
  const json = await res.json();
  return json.data;
}

export async function updatePedidoEstado(id, estado) {
  const res = await fetch(`${BASE}/pedidos/${id}/estado`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ estado }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message ?? "Error al actualizar estado");
  return json.data;
}
