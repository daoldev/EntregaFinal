import { useEffect, useState } from "react";
import { ItemList } from "../ItemList/ItemList";
import { useParams } from "react-router-dom";

import "./ItemListContainer.css";
import { getProducts } from "../../services/products";

export const ItemListContainer = ({ titulo }) => {
  const [products, setProducts] = useState([]);
  const { category } = useParams();

  useEffect(() => {
    getProducts(category)
    .then((data) => setProducts(data))
    .catch((error) => console.log(error));
  }, [category]);

  return (
    <section className="container">
      <h1>{titulo} {category}</h1>
      <ItemList lista={products} />
    </section>
  );
};
