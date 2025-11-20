import { useState } from "react";
import { useAuthContext } from "../../context/AuthContext/useAuthContext";
import { useNavigate, Navigate } from "react-router-dom";
import { FaSignInAlt } from "react-icons/fa";
import "./Login.css";

export const Login = () => {
    const [userForm, setUserForm] = useState({
        name: "",
        password: "",
    });
    const { user, login } = useAuthContext();

    const navigate = useNavigate();

    if (user) {
        return <Navigate to="/admin/alta-productos" />;

    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserForm({
            ...userForm,
            [name]: value,
        });
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        const success = login(userForm.name, userForm.password);
        if (success) {
            navigate("/admin/alta-productos");
        } else {
            alert("Credenciales incorrectas");
            setUserForm({ name: "", password: "" });
        }

    }

    return (
        <div className="login-container">
            <form onSubmit={handleSubmit} className="login-form">
                <h2>Iniciar Sesión</h2>
                <div className="form-group">
                    <label>Usuario:</label>
                    <input
                        type="text"
                        name="name"
                        value={userForm.name}
                        onChange={handleChange}
                        placeholder="Ingrese su usuario"
                    />
                </div>
                <div className="form-group">
                    <label>Contraseña:</label>
                    <input
                        type="password"
                        name="password"
                        value={userForm.password}
                        onChange={handleChange}
                        placeholder="Ingrese su contraseña"
                    />
                </div>
                <button type="submit" className="login-btn"><FaSignInAlt /> Login</button>
            </form>
        </div>
    )
};