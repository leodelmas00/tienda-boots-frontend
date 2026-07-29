import Navbar from "./Navbar/Navbar";
import { useAuth } from "../context/AuthContext";
import { useLocation, Link } from "react-router-dom";

function NavbarWrapper() {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return null;
    }

    const publicFormRoutes = ["/Login", "/Signin"];

    if (publicFormRoutes.includes(location.pathname)) {
        return null;
    }

    if (!user && location.pathname === "/") {
        return (
            <nav className="navbar navbar-expand-lg sticky-top bg-white border-bottom px-5 shadow">
                <div className="container-fluid">
                    <Link to="/" className="navbar-brand">
                        TiendaBoots
                    </Link>
                    <div className="d-flex gap-2">
                        <Link to="/Login" className="btn btn-outline-primary">
                            Iniciar sesión
                        </Link>
                        <Link to="/Signin" className="btn btn-primary">
                            Crear cuenta
                        </Link>
                    </div>
                </div>
            </nav>
        );
    }

    if (!user) {
        return null;
    }

    return <Navbar />;
}

export default NavbarWrapper;