import { useAuthContext } from "../../context/AuthContext/useAuthContext";
import { Navigate } from "react-router-dom";


export const RutaProtegida = ({ children }) => {
    const {user} = useAuthContext();
    return user ? children : <Navigate to="/" replace />;
}