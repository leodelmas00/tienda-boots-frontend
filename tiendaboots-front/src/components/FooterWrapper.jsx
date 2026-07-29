import { useAuth } from "../context/AuthContext";
import { useLocation } from "react-router-dom";
import Footer from "./Footer/Footer";

export default function FooterWrapper() {

    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return null;
    }

    if (!user && location.pathname !== "/") {
        return null;
    }

    return <Footer />;
}