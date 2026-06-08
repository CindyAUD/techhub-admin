import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";

const mockProductContext = {
  products: [],
  loading: false,
  error: null,
  fetchProducts: () => {},
  addProduct: () => {},
  updateProduct: () => {},
  deleteProduct: () => {}
};

describe("ProductCard", () => {

  test(
    "renders product information",
    () => {

      const product = {
        id: 1,
        name: "MacBook Air",
        brand: "Apple",
        category: "Laptop",
        rating: 4.8,
        stock: 15,
        price: 1200,
        image: "test.jpg"
      };

      render(
        <ProductContext.Provider value={mockProductContext}>
          <BrowserRouter>
            <ProductCard
              product={product}
            />
          </BrowserRouter>
        </ProductContext.Provider>
      );

      expect(
        screen.getByText(
          "MacBook Air"
        )
      ).toBeInTheDocument();

      expect(
        screen.getByText(
          "Apple"
        )
      ).toBeInTheDocument();

    }
  );

});