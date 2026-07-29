import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, adminOnly = false }) {

    const { user, loading } = useAuth();

    if (loading) {
        return <p>Cargando...</p>;
    }

    if (!user) {
        return <Navigate to="/Login" replace />;
    }

    if (adminOnly && user.rol !== 'admin') {
        return <Navigate to="/Home" replace />;
    }

    return children;
}

export default ProtectedRoute;