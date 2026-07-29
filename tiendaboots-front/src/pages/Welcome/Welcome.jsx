import { Link } from "react-router-dom";
import Hero from "../../components/Hero/Hero";
import { useProductos } from "../../hooks/useProductos";
import "./Welcome.css";

export default function Welcome() {
  const { productos, loading, error } = useProductos({});

  return (
    <>
      <Hero />

      <section className="welcome-cta text-center py-5">
        <h2>Encontrá tu par ideal</h2>
        <p className="lead mb-4">
          Explorá nuestra colección y registrate para poder comprar.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <Link to="/Login" className="btn btn-primary btn-lg">
            Iniciar sesión
          </Link>
          <Link to="/Signin" className="btn btn-outline-primary btn-lg">
            Crear cuenta
          </Link>
        </div>
      </section>

      <section className="welcome-products container my-5">
        <h2 className="text-center mb-4">Nuestros productos</h2>

        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
          </div>
        )}

        {error && !loading && (
          <div className="alert alert-danger text-center">
            Error al cargar productos: {error}
          </div>
        )}

        {!loading && !error && productos.length > 0 && (
          <div className="row g-4">
            {productos.map((producto) => (
              <div className="col-12 col-sm-6 col-lg-4" key={producto.id}>
                <div className="card h-100 welcome-product-card">
                  <img
                    src={producto.imagen}
                    className="card-img-top img-fluid"
                    alt={producto.nombre}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{producto.nombre}</h5>
                    <p className="card-text">{producto.descripcion}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
