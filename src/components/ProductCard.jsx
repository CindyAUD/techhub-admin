import { Link } from "react-router-dom";
import { useState } from "react";

import DeleteModal from "./DeleteModal";
import useProducts from "../hooks/useProducts";

function ProductCard({ product }) {
  const [showModal, setShowModal] = useState(false);
  const { deleteProduct } = useProducts();

  function handleDelete() {
    deleteProduct(product.id);
    setShowModal(false);
  }

  return (
    <>
      <div className="product-card">
        <div className="product-details">
          <h3>{product.name}</h3>
          <p>{product.brand}</p>
          <p>{product.category}</p>
          <p>${product.price}</p>
          <p>Stock: {product.stock}</p>
        </div>

        <div className="card-actions">
          <Link to={`/products/${product.id}/edit`}>Edit</Link>
          <button onClick={() => setShowModal(true)}>Delete</button>
        </div>
      </div>

      {showModal && (
        <DeleteModal
          onConfirm={handleDelete}
          onCancel={() => setShowModal(false)}
        />
      )}
    </>
  );
}

export default ProductCard;
