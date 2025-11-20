import { Link } from "react-router-dom";
import { useAuthContext } from "../../../context/AuthContext/useAuthContext";
import { FaSignOutAlt } from "react-icons/fa";
import "./AdminHeader.css";

export const AdminHeader = () => {
    const { logout } = useAuthContext();

    return (
        <header className="admin-header">
            <Link to={"/"}>
                <img className="logo" src="/images/logo.png" alt="logo" />
            </Link>
            <nav>
                <ul>
                    <li>
                        <button onClick={logout} className="logout-btn">
                            <FaSignOutAlt /> Logout
                        </button>
                    </li>
                </ul>
            </nav>
        </header>
    );
};
