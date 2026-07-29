// src/pages/Products/Products.jsx
import { useState } from "react";
import ProductCard from "../../components/ProductCard/ProductCard";
import ProductModal from "../../components/ProductModal/ProductModal";
import Cart from "../Cart/Cart";
import { useProductos } from "../../hooks/useProductos";
import { crearPedido } from "../../services/pedidosService";

import "./Products.css";

const COLORES = ["Marrón", "Negro", "Bordo", "Gris"];
const TALLAS = ["37", "38", "39", "40", "41", "42", "43"];

const FILTROS_INICIALES = {
  busqueda: "",
  color: "",
  talla: "",
  precioMin: "",
  precioMax: "",
};

export default function Products() {
  const [filtros, setFiltros] = useState(FILTROS_INICIALES);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [carrito, setCarrito] = useState([]);
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [toast, setToast] = useState(null);

  // ── Datos desde la API ──
  const { productos, loading, error, refetch } = useProductos(filtros);

  // ── Helpers filtros ──
  const setFiltro = (key, val) => setFiltros((p) => ({ ...p, [key]: val }));
  const resetFiltros = () => setFiltros(FILTROS_INICIALES);

  // ── Carrito ──
  const agregarAlCarrito = (producto) =>
    setCarrito((prev) => {
      const existe = prev.find((p) => p.id === producto.id);
      return existe
        ? prev.map((p) =>
            p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p,
          )
        : [...prev, { ...producto, cantidad: 1 }];
    });

  const quitarDelCarrito = (id) =>
    setCarrito((p) => p.filter((x) => x.id !== id));
  const cambiarCantidad = (id, delta) =>
    setCarrito((p) =>
      p
        .map((x) => (x.id === id ? { ...x, cantidad: x.cantidad + delta } : x))
        .filter((x) => x.cantidad > 0),
    );
  const limpiarCarrito = () => setCarrito([]);
  const totalCarrito = carrito.reduce((acc, p) => acc + p.cantidad, 0);

  // ── Finalizar compra ──
  const showToast = (mensaje, tipo = "success") => {
    setToast({ mensaje, tipo });
    setTimeout(() => setToast(null), 3500);
  };

  const finalizarCompra = async () => {
    try {
      await crearPedido(carrito);
      setCarrito([]);
      setCarritoAbierto(false);
      showToast("Pedido realizado con éxito");
    } catch (err) {
      showToast(err.message || "Error al crear el pedido", "danger");
    }
  };

  // ── Chips ──
  const chips = [];
  if (filtros.busqueda)
    chips.push({ label: `"${filtros.busqueda}"`, key: "busqueda" });
  if (filtros.color)
    chips.push({ label: `Color: ${filtros.color}`, key: "color" });
  if (filtros.talla)
    chips.push({ label: `Talla: ${filtros.talla}`, key: "talla" });
  if (filtros.precioMin || filtros.precioMax)
    chips.push({
      label: `Precio: $${filtros.precioMin || "0"} – $${filtros.precioMax || "∞"}`,
      key: "precio",
    });

  const removeChip = (key) => {
    if (key === "precio")
      setFiltros((p) => ({ ...p, precioMin: "", precioMax: "" }));
    else setFiltro(key, "");
  };

  return (
    <div className="products-page container-fluid my-4 px-3 px-md-4">
      {/* ── Encabezado ── */}
      <div className="products-header mb-4">
        <div>
          <h2 className="products-heading">Nuestras Botas</h2>
          <p className="products-subheading">Encontrá tu par ideal</p>
        </div>
        <button className="cart-fab" onClick={() => setCarritoAbierto(true)}>
          <i className="bi bi-bag" />
          {totalCarrito > 0 && (
            <span className="cart-badge">{totalCarrito}</span>
          )}
        </button>
      </div>

      {/* ── Buscador ── */}
      <div className="search-wrapper mb-3">
        <div className="search-box">
          <i className="bi bi-search search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Buscar producto..."
            value={filtros.busqueda}
            onChange={(e) => setFiltro("busqueda", e.target.value)}
          />
          {filtros.busqueda && (
            <button
              className="search-clear"
              onClick={() => setFiltro("busqueda", "")}
              type="button"
            >
              <i className="bi bi-x-lg" />
            </button>
          )}
        </div>
        {!loading && (
          <span className="result-count">
            {productos.length} resultado{productos.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {/* ── Chips activos ── */}
      {chips.length > 0 && (
        <div className="chips-row mb-3">
          {chips.map((chip) => (
            <span key={chip.key} className="filter-chip">
              {chip.label}
              <button
                className="chip-remove"
                onClick={() => removeChip(chip.key)}
              >
                <i className="bi bi-x" />
              </button>
            </span>
          ))}
          <button className="clear-all-btn" onClick={resetFiltros}>
            Limpiar todo
          </button>
        </div>
      )}

      <div className="products-layout">
        {/* ── Sidebar desktop ── */}
        <aside className="filter-sidebar d-none d-md-flex">
          <p className="filter-title">Filtrar por</p>

          <div className="filter-section">
            <p className="filter-section-label">Color</p>
            <div className="nav flex-column nav-pills">
              <button
                className={`nav-link text-start${!filtros.color ? " active" : ""}`}
                onClick={() => setFiltro("color", "")}
                type="button"
              >
                Todos
              </button>
              {COLORES.map((c) => (
                <button
                  key={c}
                  className={`nav-link text-start${filtros.color === c ? " active" : ""}`}
                  onClick={() =>
                    setFiltro("color", filtros.color === c ? "" : c)
                  }
                  type="button"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <p className="filter-section-label">Talla</p>
            <div className="talla-grid">
              {TALLAS.map((t) => (
                <button
                  key={t}
                  className={`talla-btn${filtros.talla === t ? " active" : ""}`}
                  onClick={() =>
                    setFiltro("talla", filtros.talla === t ? "" : t)
                  }
                  type="button"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <p className="filter-section-label">Precio</p>
            <div className="price-inputs">
              <input
                type="number"
                className="price-input"
                placeholder="Mín"
                value={filtros.precioMin}
                onChange={(e) => setFiltro("precioMin", e.target.value)}
              />
              <span className="price-sep">—</span>
              <input
                type="number"
                className="price-input"
                placeholder="Máx"
                value={filtros.precioMax}
                onChange={(e) => setFiltro("precioMax", e.target.value)}
              />
            </div>
          </div>
        </aside>

        {/* ── Filtro mobile ── */}
        <div className="d-flex d-md-none mb-3">
          <div className="dropdown">
            <button
              className="btn dropdown-toggle"
              type="button"
              onClick={() => setOpenDropdown((p) => !p)}
              aria-expanded={openDropdown}
            >
              <i className="bi bi-funnel me-1" />
              Filtrar
            </button>
            <ul
              className={`dropdown-menu p-3${openDropdown ? " show" : ""}`}
              style={{ minWidth: 220 }}
            >
              <li>
                <p className="filter-section-label">Color</p>
                <select
                  className="form-select form-select-sm mb-3"
                  value={filtros.color}
                  onChange={(e) => setFiltro("color", e.target.value)}
                >
                  <option value="">Todos</option>
                  {COLORES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </li>
              <li>
                <p className="filter-section-label">Talla</p>
                <select
                  className="form-select form-select-sm mb-3"
                  value={filtros.talla}
                  onChange={(e) => setFiltro("talla", e.target.value)}
                >
                  <option value="">Todas</option>
                  {TALLAS.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </li>
              <li>
                <p className="filter-section-label">Precio</p>
                <div className="d-flex gap-2 mb-2">
                  <input
                    type="number"
                    className="form-control form-control-sm"
                    placeholder="Mín"
                    value={filtros.precioMin}
                    onChange={(e) => setFiltro("precioMin", e.target.value)}
                  />
                  <input
                    type="number"
                    className="form-control form-control-sm"
                    placeholder="Máx"
                    value={filtros.precioMax}
                    onChange={(e) => setFiltro("precioMax", e.target.value)}
                  />
                </div>
              </li>
              <li>
                <button
                  className="clear-all-btn mt-1"
                  onClick={() => {
                    resetFiltros();
                    setOpenDropdown(false);
                  }}
                >
                  Limpiar filtros
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Grid ── */}
        <div className="flex-grow-1">
          {/* Estado de carga */}
          {loading && (
            <div className="loading-grid">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="skeleton-card" />
              ))}
            </div>
          )}

          {/* Error */}
          {error && !loading && (
            <div className="empty-state">
              <i className="bi bi-wifi-off empty-icon" />
              <p className="empty-title">Error al cargar productos</p>
              <p className="empty-sub">{error}</p>
              <button className="btn dropdown-toggle mt-2" onClick={refetch}>
                Reintentar
              </button>
            </div>
          )}

          {/* Sin resultados */}
          {!loading && !error && productos.length === 0 && (
            <div className="empty-state">
              <i className="bi bi-search empty-icon" />
              <p className="empty-title">Sin resultados</p>
              <p className="empty-sub">
                Ningún producto coincide con tu búsqueda.
              </p>
              <button
                className="btn dropdown-toggle mt-2"
                onClick={resetFiltros}
              >
                Limpiar filtros
              </button>
            </div>
          )}

          {/* Productos */}
          {!loading && !error && productos.length > 0 && (
            <div className="row g-4">
              {productos.map((producto) => (
                <div className="col-12 col-sm-6 col-xl-4" key={producto.id}>
                  <ProductCard
                    producto={producto}
                    onAmpliar={() => setProductoSeleccionado(producto)}
                    onAgregar={() => agregarAlCarrito(producto)}
                    enCarrito={carrito.some((p) => p.id === producto.id)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Modal ── */}
      <ProductModal
        producto={productoSeleccionado}
        onClose={() => setProductoSeleccionado(null)}
        onAgregar={() => agregarAlCarrito(productoSeleccionado)}
        enCarrito={carrito.some((p) => p.id === productoSeleccionado?.id)}
      />

      {/* ── Carrito ── */}
      <Cart
        abierto={carritoAbierto}
        onCerrar={() => setCarritoAbierto(false)}
        items={carrito}
        onQuitar={quitarDelCarrito}
        onCambiarCantidad={cambiarCantidad}
        onPedidoExitoso={finalizarCompra}
      />

      {/* ── Toast ── */}
      {toast && (
        <div className={`checkout-toast checkout-toast-${toast.tipo}`}>
          <i className={`bi ${toast.tipo === "success" ? "bi-check-circle-fill" : "bi-exclamation-circle-fill"} me-2`} />
          {toast.mensaje}
        </div>
      )}
    </div>
  );
}
