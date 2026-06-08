import {
  useEffect,
  useState
} from "react";

import { useParams }
from "react-router-dom";

import useProducts
from "../hooks/useProducts";

function EditProductPage() {

  const { id } = useParams();

  const {
    updateProduct
  } = useProducts();

  const [product, setProduct] =
    useState(null);

  const [success, setSuccess] =
    useState(false);

  useEffect(() => {

    fetch(
      `http://localhost:3000/products/${id}`
    )
      .then((res) => res.json())
      .then(setProduct);

  }, [id]);

  if (!product) {
    return <h2>Loading...</h2>;
  }

  function handleChange(e) {

    setProduct({
      ...product,
      [e.target.name]:
        e.target.value
    });

  }

  async function handleSubmit(
    e
  ) {

    e.preventDefault();

    await updateProduct(
      id,
      product
    );

    setSuccess(true);
  }

  return (
    <div className="container">

      <h1>
        Edit Product
      </h1>

      {success && (
        <div className="success">
          Product Updated!
        </div>
      )}

      <form
        className="product-form"
        onSubmit={handleSubmit}
      >

        <input
          name="name"
          value={product.name}
          onChange={handleChange}
        />

        <input
          name="brand"
          value={product.brand}
          onChange={handleChange}
        />

        <input
          name="price"
          value={product.price}
          onChange={handleChange}
        />

        <input
          name="stock"
          value={product.stock}
          onChange={handleChange}
        />

        <button type="submit">
          Save Changes
        </button>

      </form>

    </div>
  );
}

export default EditProductPage;