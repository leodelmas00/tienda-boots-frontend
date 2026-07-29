const BASE = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

// Convierte el array del carrito al formato que espera el backend
export async function crearPedido(carritoItems) {
  const items = carritoItems.map((p) => ({
    id_producto:    p.id,
    cantidad:       p.cantidad,
    precioUnitario: p.precioNum,
  }));

  const res = await fetch(`${BASE}/pedidos`, {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",       // envía la cookie JWT automáticamente
    body: JSON.stringify({ items }),
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.message ?? "Error al crear el pedido");
  return json.data;
}

export async function getMisPedidos() {
  const res = await fetch(`${BASE}/pedidos`, { credentials: "include" });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message ?? "Error al obtener pedidos");
  return json.data;
}