import { BrowserRouter, Routes, Route } from "react-router-dom";

import './styles/reset.css';
import './styles/global.css';
import './styles/variables.css';

import Welcome from './pages/Welcome/Welcome';
import Login from './pages/Login/Login';
import Signin from './pages/Signin/Signin';
import Home from './pages/Home/Home';
import Contact from './pages/Contact/Contact';
import Products from './pages/Products/Products';
import UpdateProfile from './pages/UpdateProfile/UpdateProfile';
import Admin from './pages/Admin/Admin';

import ProtectedRoute from './components/ProtectedRoute';
import NavbarWrapper from './components/NavbarWrapper';
import FooterWrapper from './components/FooterWrapper';

function App() {
    return (
        <BrowserRouter>

            <NavbarWrapper />

            <Routes>

                {/* Rutas públicas */}

                <Route path="/" element={<Welcome />} />
                <Route path="/Login" element={<Login />} />
                <Route path="/Signin" element={<Signin />} />

                {/* Rutas privadas */}
                <Route path="/Home" element={ <ProtectedRoute> <Home /> </ProtectedRoute>} />
                <Route path="/Contact" element={ <ProtectedRoute> <Contact /> </ProtectedRoute> }/>
                <Route path="/Products" element={ <ProtectedRoute> <Products /> </ProtectedRoute> } />
                <Route path="/UpdateProfile" element={ <ProtectedRoute> <UpdateProfile /> </ProtectedRoute> } />
                <Route path="/Admin" element={ <ProtectedRoute adminOnly> <Admin /> </ProtectedRoute> } />

            </Routes>

            <FooterWrapper />

        </BrowserRouter>
    );
}

export default App;