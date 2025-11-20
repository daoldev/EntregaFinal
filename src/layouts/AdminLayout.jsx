import { Outlet } from "react-router-dom";
import { AdminHeader } from "../components/adminComponents/AdminHeader/AdminHeader";
import { useAuthContext } from "../context/AuthContext/useAuthContext";

export const AdminLayout = () => {
  const { user } = useAuthContext();

  return (
    <section className="admin-layout">
      {user && <AdminHeader />}
      <Outlet />
    </section>
  );
};