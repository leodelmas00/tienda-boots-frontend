import { useState, useEffect } from 'react'
import AgregarProducto from './AgregarProducto'
import { getProductos, createProducto, updateProducto, deleteProducto } from '../../services/adminService'
import './ProductosAdmin.css'

export default function ProductosAdmin() {
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [productoEditando, setProductoEditando] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const data = await getProductos()
        if (!cancelled) setProductos(data)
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

  const refetchProductos = async () => {
    try {
      const data = await getProductos()
      setProductos(data)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleAgregar = async (nuevoProducto) => {
    try {
      await createProducto(nuevoProducto)
      setShowModal(false)
      showToast('Producto agregado correctamente')
      refetchProductos()
    } catch (err) {
      showToast(err.message, 'danger')
    }
  }

  const handleEditar = (producto) => {
    setProductoEditando(producto)
    setShowModal(true)
  }

  const handleGuardarEdicion = async (productoEditado) => {
    try {
      await updateProducto(productoEditado.id, productoEditado)
      setProductoEditando(null)
      setShowModal(false)
      showToast('Producto editado correctamente')
      refetchProductos()
    } catch (err) {
      showToast(err.message, 'danger')
    }
  }

  const handleEliminar = async (id) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return
    try {
      await deleteProducto(id)
      showToast('Producto eliminado')
      refetchProductos()
    } catch (err) {
      showToast(err.message, 'danger')
    }
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setProductoEditando(null)
  }

  if (loading) {
    return <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
  }

  if (error) {
    return <div className="alert alert-danger">Error: {error} <button className="btn btn-sm btn-outline-danger ms-2" onClick={refetchProductos}>Reintentar</button></div>
  }

  return (
    <div className="productos-admin">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2 mb-4">
        <h2 className="section-title">Gestión de Productos</h2>
        <button className="btn btn-add" onClick={() => { setProductoEditando(null); setShowModal(true) }}>
          <i className="bi bi-plus-lg me-1"></i> Agregar Producto
        </button>
      </div>

      <div className="table-responsive d-none d-md-block">
        <table className="table align-middle table-productos">
          <thead>
            <tr>
              <th style={{ width: '60px' }}>Img</th>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th>Color</th>
              <th>Stock</th>
              <th style={{ width: '160px' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto) => (
              <tr key={producto.id}>
                <td>
                  <img src={producto.imagen} alt={producto.nombre} className="table-thumb" />
                </td>
                <td className="fw-semibold">{producto.nombre}</td>
                <td className="text-muted td-desc">{producto.descripcion}</td>
                <td className="fw-bold">{producto.precio}</td>
                <td>{producto.color}</td>
                <td>
                  <span className={`badge ${producto.stock === 'En stock' ? 'bg-success' : 'bg-danger'}`}>
                    {producto.stock}
                  </span>
                </td>
                <td>
                  <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => handleEditar(producto)}>
                      <i className="bi bi-pencil"></i> <span className="d-none d-md-inline">Editar</span>
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleEliminar(producto.id)}>
                      <i className="bi bi-trash"></i> <span className="d-none d-md-inline">Eliminar</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="productos-cards d-md-none">
        {productos.map((producto) => (
          <div key={producto.id} className="producto-card">
            <div className="producto-card-img">
              <img src={producto.imagen} alt={producto.nombre} />
              <span className={`badge ${producto.stock === 'En stock' ? 'bg-success' : 'bg-danger'}`}>
                {producto.stock}
              </span>
            </div>
            <div className="producto-card-body">
              <h5 className="producto-card-name">{producto.nombre}</h5>
              <p className="producto-card-desc">{producto.descripcion}</p>
              <div className="producto-card-details">
                <span className="producto-card-price">{producto.precio}</span>
                <span className="producto-card-color">{producto.color}</span>
              </div>
              <div className="producto-card-actions">
                <button className="btn btn-sm btn-outline-secondary flex-grow-1" onClick={() => handleEditar(producto)}>
                  <i className="bi bi-pencil me-1"></i> Editar
                </button>
                <button className="btn btn-sm btn-outline-danger flex-grow-1" onClick={() => handleEliminar(producto.id)}>
                  <i className="bi bi-trash me-1"></i> Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AgregarProducto
        key={showModal ? (productoEditando?.id ?? 'new') : null}
        show={showModal}
        onClose={handleCloseModal}
        onGuardar={productoEditando ? handleGuardarEdicion : handleAgregar}
        producto={productoEditando}
      />

      {toast && (
        <div className={`toast-admin toast-admin-${toast.tipo}`}>
          <i className={`bi ${toast.tipo === 'success' ? 'bi-check-circle-fill' : 'bi-info-circle-fill'} me-2`}></i>
          {toast.mensaje}
        </div>
      )}
    </div>
  )
}
