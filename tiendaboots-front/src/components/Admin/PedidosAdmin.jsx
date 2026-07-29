import { useState, useEffect } from 'react'
import { getAllPedidos, updatePedidoEstado } from '../../services/adminService'
import './PedidosAdmin.css'

function badgeClass(estado) {
  if (estado === 'Completado' || estado === 'completado') return 'badge bg-success'
  if (estado === 'Pendiente' || estado === 'pendiente') return 'badge bg-warning text-dark'
  return 'badge bg-danger'
}

function formatFecha(fecha) {
  if (!fecha) return ''
  return new Date(fecha).toLocaleDateString('es-AR')
}

function formatTotal(total) {
  return `$${Number(total).toLocaleString('es-AR')}`
}

export default function PedidosAdmin() {
  const [pedidos, setPedidos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [toast, setToast] = useState(null)
  const [procesando, setProcesando] = useState(null)

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const data = await getAllPedidos()
        if (!cancelled) setPedidos(data)
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  const showToast = (mensaje, tipo = 'success') => {
    setToast({ mensaje, tipo })
    setTimeout(() => setToast(null), 2500)
  }

  const handleCambiarEstado = async (id, nuevoEstado) => {
    setProcesando(id)
    try {
      await updatePedidoEstado(id, nuevoEstado)
      setPedidos((prev) =>
        prev.map((p) => (p.id_pedido === id ? { ...p, estado: nuevoEstado } : p))
      )
      showToast('Estado actualizado')
    } catch (err) {
      showToast(err.message, 'danger')
    } finally {
      setProcesando(null)
    }
  }

  const handleEnviar = (id) => handleCambiarEstado(id, 'completado')

  const handleCancelar = (id) => {
    if (!window.confirm('¿Estás seguro de cancelar este pedido?')) return
    handleCambiarEstado(id, 'cancelado')
  }

  if (loading) {
    return <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
  }

  if (error) {
    return <div className="alert alert-danger">Error: {error} <button className="btn btn-sm btn-outline-danger ms-2" onClick={() => {
      setLoading(true)
      setError(null)
      getAllPedidos().then(setPedidos).catch((err) => setError(err.message)).finally(() => setLoading(false))
    }}>Reintentar</button></div>
  }

  return (
    <div className="pedidos-admin">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-4">
        <h2 className="section-title">Pedidos Recientes</h2>
        <span className="text-muted">{pedidos.length} pedidos</span>
      </div>

      <div className="table-responsive d-none d-md-block">
        <table className="table table-hover align-middle">
          <thead>
            <tr>
              <th>#</th>
              <th>Cliente</th>
              <th>Productos</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Fecha</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map((pedido) => (
              <tr key={pedido.id_pedido}>
                <td>{pedido.id_pedido}</td>
                <td className="fw-semibold">{pedido.cliente_nombre} {pedido.cliente_apellido}</td>
                <td>
                  {pedido.detalles?.map((d, i) => (
                    <span key={i}>{d.nombre} x{d.cantidad}{i < pedido.detalles.length - 1 ? ', ' : ''}</span>
                  ))}
                </td>
                <td className="fw-semibold">{formatTotal(pedido.total)}</td>
                <td><span className={badgeClass(pedido.estado)}>{pedido.estado}</span></td>
                <td>{formatFecha(pedido.fecha_pedido)}</td>
                <td>
                  <div className="d-flex gap-1">
                    {pedido.estado === 'pendiente' && (
                      <button
                        className="btn btn-enviar btn-sm"
                        disabled={procesando === pedido.id_pedido}
                        onClick={() => handleEnviar(pedido.id_pedido)}
                      >
                        <i className="bi bi-truck me-1" />
                        Enviar
                      </button>
                    )}
                    {pedido.estado !== 'cancelado' && (
                      <button
                        className="btn btn-cancelar btn-sm"
                        disabled={procesando === pedido.id_pedido}
                        onClick={() => handleCancelar(pedido.id_pedido)}
                      >
                        <i className="bi bi-x-circle me-1" />
                        Cancelar
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pedidos-cards d-md-none">
        {pedidos.map((pedido) => (
          <div key={pedido.id_pedido} className="pedido-card">
            <div className="pedido-card-header">
              <span className="pedido-card-id">#{pedido.id_pedido}</span>
              <span className={badgeClass(pedido.estado)}>{pedido.estado}</span>
            </div>
            <div className="pedido-card-body">
              <div className="pedido-card-row">
                <span className="pedido-card-label">Cliente</span>
                <span className="fw-semibold">{pedido.cliente_nombre} {pedido.cliente_apellido}</span>
              </div>
              <div className="pedido-card-row">
                <span className="pedido-card-label">Productos</span>
                <span>
                  {pedido.detalles?.map((d, i) => (
                    <span key={i}>{d.nombre} x{d.cantidad}{i < pedido.detalles.length - 1 ? ', ' : ''}</span>
                  ))}
                </span>
              </div>
              <div className="pedido-card-row">
                <span className="pedido-card-label">Total</span>
                <span className="fw-bold">{formatTotal(pedido.total)}</span>
              </div>
              <div className="pedido-card-row">
                <span className="pedido-card-label">Fecha</span>
                <span>{formatFecha(pedido.fecha_pedido)}</span>
              </div>
              <div className="pedido-card-actions">
                {pedido.estado === 'pendiente' && (
                  <button
                    className="btn btn-enviar btn-sm"
                    disabled={procesando === pedido.id_pedido}
                    onClick={() => handleEnviar(pedido.id_pedido)}
                  >
                    <i className="bi bi-truck me-1" />
                    Enviar
                  </button>
                )}
                {pedido.estado !== 'cancelado' && (
                  <button
                    className="btn btn-cancelar btn-sm"
                    disabled={procesando === pedido.id_pedido}
                    onClick={() => handleCancelar(pedido.id_pedido)}
                  >
                    <i className="bi bi-x-circle me-1" />
                    Cancelar
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {toast && (
        <div className={`toast-admin toast-admin-${toast.tipo}`}>
          <i className={`bi ${toast.tipo === 'success' ? 'bi-check-circle-fill' : 'bi-info-circle-fill'} me-2`}></i>
          {toast.mensaje}
        </div>
      )}
    </div>
  )
}
