import { useState } from "react";

import useProducts from "../hooks/useProducts";

import ProductList from "../components/ProductList";

import SearchBar from "../components/SearchBar";

import CategoryFilter from "../components/CategoryFilter";

function ProductsPage() {
  const {
    products,
    loading,
    error
  } = useProducts();

  const [searchTerm, setSearchTerm] =
    useState("");

  const [category, setCategory] =
    useState("All");

  const filteredProducts =
    products.filter((product) => {
      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      const matchesCategory =
        category === "All"
          ? true
          : product.category ===
            category;

      return (
        matchesSearch &&
        matchesCategory
      );
    });

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div className="container">
      <h1>Products</h1>

      <div className="filter-row">
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={
            setSearchTerm
          }
        />

        <CategoryFilter
          category={category}
          setCategory={setCategory}
        />
      </div>

      <ProductList
        products={filteredProducts}
      />
    </div>
  );
}

export default ProductsPage;