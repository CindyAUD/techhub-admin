import {
  createContext,
  useState,
  useEffect
} from "react";

export const ProductContext =
  createContext();

function ProductProvider({ children }) {
  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  function fetchProducts() {
    setLoading(true);

    fetch("http://localhost:3000/products")
      .then((res) => {
        if (!res.ok) {
          throw new Error(
            "Failed to fetch products"
          );
        }

        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }
  async function addProduct(product) {
  await fetch(
    "http://localhost:3000/products",
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json"
      },
      body: JSON.stringify(product)
    }
  );

  fetchProducts();
}
async function updateProduct(
  id,
  updates
) {
  await fetch(
    `http://localhost:3000/products/${id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type":
          "application/json"
      },
      body: JSON.stringify(updates)
    }
  );

  fetchProducts();
}
async function deleteProduct(id) {
  await fetch(
    `http://localhost:3000/products/${id}`,
    {
      method: "DELETE"
    }
  );

  fetchProducts();
}

  const value = {
  products,
  loading,
  error,
  fetchProducts,

  addProduct,
  updateProduct,
  deleteProduct
};

  return (
    <ProductContext.Provider
      value={value}
    >
      {children}
    </ProductContext.Provider>
  );
}

export default ProductProvider;