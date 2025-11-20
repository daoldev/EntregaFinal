import { useState } from "react";
import { FaMinus, FaPlus, FaCartPlus } from "react-icons/fa";
import "./Count.css";

export const Count = ({ btnText, onConfirm }) => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((prev) => prev + 1);
  };

  const decrement = () => {
    setCount((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const confirm = () => {
    if (count > 0) {
      onConfirm(count);
    }
  };

  return (
    <div className="count-container">
      <div className="count-buttons">
        <button className="btn" onClick={decrement} disabled={count === 0}>
          <FaMinus />
        </button>
        <span>{count}</span>
        <button className="btn" onClick={increment}>
          <FaPlus />
        </button>
      </div>

      <button className="btn btn-add" onClick={confirm} disabled={count === 0}>
        <FaCartPlus /> {btnText}
      </button>
    </div>
  );
};
