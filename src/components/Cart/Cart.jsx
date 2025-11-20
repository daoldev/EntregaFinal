import { Link } from "react-router-dom";
import { useCartContext } from "../../context/CartContext/useCartContext";
import { Item } from "../Item/Item";
import { FaTrash, FaCheck, FaTrashAlt } from "react-icons/fa";
import "./Cart.css";

export const Cart = () => {
  const { cart, clearCart, deleteItem, total, checkout } = useCartContext();

  return (
    <>
      <h2>Carrito de compras</h2>
      <section className="item-list-container">
        {cart.length ? (
          cart.map((prod) => (
            <Item key={prod.id} {...prod}>
              <span>Cantidad: {prod.quantity} </span>
              <button className="btn btn-danger" onClick={() => deleteItem(prod.id)}>
                <FaTrash /> Eliminar
              </button>
            </Item>
          ))
        ) : (
          <>
            <p>El carrito está vacío</p>
          </>
        )}
      </section>
      <section>
        {cart.length ? (
          <div className="btn-container">
            <div className="total-pagar">
              <p>Total a pagar: ${total()}</p>
            </div>
            <button className="btn btn-success" onClick={checkout}>
              <FaCheck /> Finalizar compra
            </button>
            <button className="btn btn-danger" onClick={clearCart}>
              <FaTrashAlt /> Vaciar carrito
            </button>
          </div>
        ) : (
          <div className="btn-container">
            <Link className="btn" to="/">
              Volver al inicio
            </Link>
          </div>
        )}
      </section>

    </>
  );
};
