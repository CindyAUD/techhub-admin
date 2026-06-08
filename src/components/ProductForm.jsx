import {
  useState,
  useId
} from "react";
import useProducts from "../hooks/useProducts";

function ProductForm() {
  const nameId = useId();
  const { addProduct } =
  useProducts();

  const [formData, setFormData] =
    useState({
      name: "",
      brand: "",
      category: "Laptop",
      description: "",
      price: "",
      stock: "",
      image: ""
    });

  const [success, setSuccess] =
    useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const newProduct = {
      ...formData,
      price: Number(
        formData.price
      ),
      stock: Number(
        formData.stock
      ),
      rating: 4.5,
      featured: false
    };

    await addProduct(
  newProduct
);

    setSuccess(true);

    setFormData({
      name: "",
      brand: "",
      category: "Laptop",
      description: "",
      price: "",
      stock: "",
      image: ""
    });
  }

  return (
    <>
      {success && (
        <div className="success">
          Product Added
          Successfully!
        </div>
      )}

      <form
        className="product-form"
        onSubmit={handleSubmit}
      >
        <label htmlFor={nameId}>
          Product Name
        </label>

        <input
          id={nameId}
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          name="brand"
          placeholder="Brand"
          value={formData.brand}
          onChange={handleChange}
          required
        />

        <select
          name="category"
          value={
            formData.category
          }
          onChange={handleChange}
        >
          <option>
            Laptop
          </option>

          <option>
            Phone
          </option>

          <option>
            Audio
          </option>
        </select>

        <textarea
          name="description"
          placeholder="Description"
          value={
            formData.description
          }
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
        />

        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={formData.stock}
          onChange={handleChange}
        />

        <input
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
        />

        <button type="submit">
          Add Product
        </button>
      </form>
    </>
  );
}

export default ProductForm;