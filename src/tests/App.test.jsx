import {
  render,
  screen
} from "@testing-library/react";

import { BrowserRouter }
from "react-router-dom";

import { ProductContext }
from "../context/ProductContext";

import App from "../App";

const mockProductContext = {
  products: [],
  loading: false,
  error: null,
  fetchProducts: () => {},
  addProduct: () => {},
  updateProduct: () => {},
  deleteProduct: () => {}
};

describe("App", () => {

  test(
    "renders navbar",
    () => {

      render(
        <ProductContext.Provider value={mockProductContext}>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </ProductContext.Provider>
      );

      expect(
        screen.getByRole("link", {
          name: /dashboard/i
        })
      ).toBeInTheDocument();

    }
  );

});