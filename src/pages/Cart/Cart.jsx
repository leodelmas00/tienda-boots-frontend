import "./Cart.css";

export default function Cart({ abierto, onCerrar, items, onQuitar, onCambiarCantidad, onPedidoExitoso }) {
  const total = items.reduce((acc, p) => acc + p.precioNum * p.cantidad, 0);
  const formatPrecio = (n) => "$" + n.toLocaleString("es-AR");

  return (
    <>
      {/* Overlay */}
      <div
        className={`cart-overlay${abierto ? " visible" : ""}`}
        onClick={onCerrar}
        aria-hidden="true"
      />

      {/* Panel lateral */}
      <aside className={`cart-panel${abierto ? " open" : ""}`} aria-label="Carrito de compras">
        <div className="cart-header">
          <h5 className="cart-title">
            <i className="bi bi-bag me-2" />
            Mi carrito
          </h5>
          <button className="cart-close" onClick={onCerrar} aria-label="Cerrar carrito">
            <i className="bi bi-x-lg" />
          </button>
        </div>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <i className="bi bi-bag-x cart-empty-icon" />
              <p className="cart-empty-title">Tu carrito está vacío</p>
              <p className="cart-empty-sub">Agregá productos para verlos acá.</p>
            </div>
          ) : (
            <ul className="cart-list">
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <img src={item.imagen} alt={item.nombre} className="cart-item-img" />
                  <div className="cart-item-info">
                    <p className="cart-item-name">{item.nombre}</p>
                    <p className="cart-item-meta">
                      Talla {item.talla} · {item.color}
                    </p>
                    <p className="cart-item-price">{formatPrecio(item.precioNum)}</p>
                    <div className="cart-qty">
                      <button
                        className="qty-btn"
                        onClick={() => onCambiarCantidad(item.id, -1)}
                        aria-label="Reducir cantidad"
                      >
                        <i className="bi bi-dash" />
                      </button>
                      <span className="qty-num">{item.cantidad}</span>
                      <button
                        className="qty-btn"
                        onClick={() => onCambiarCantidad(item.id, 1)}
                        aria-label="Aumentar cantidad"
                      >
                        <i className="bi bi-plus" />
                      </button>
                    </div>
                  </div>
                  <button
                    className="cart-item-remove"
                    onClick={() => onQuitar(item.id)}
                    aria-label={`Quitar ${item.nombre}`}
                  >
                    <i className="bi bi-trash3" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total-row">
              <span className="cart-total-label">Total</span>
              <span className="cart-total-value">{formatPrecio(total)}</span>
            </div>
            <button className="cart-checkout-btn" onClick={onPedidoExitoso}>
              <i className="bi bi-lock me-2" />
              Finalizar compra
            </button>
            <button className="cart-continue-btn" onClick={onCerrar}>
              Seguir comprando
            </button>
          </div>
        )}
      </aside>
    </>
  );
}