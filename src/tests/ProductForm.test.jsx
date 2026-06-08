import {
  render,
  screen,
  fireEvent
} from "@testing-library/react";

import { ProductContext }
from "../context/ProductContext";

import ProductForm
from "../components/ProductForm";

const mockProductContext = {
  products: [],
  loading: false,
  error: null,
  fetchProducts: () => {},
  addProduct: () => {},
  updateProduct: () => {},
  deleteProduct: () => {}
};

describe("ProductForm", () => {

  test(
    "accepts form input",
    () => {

      render(
        <ProductContext.Provider value={mockProductContext}>
          <ProductForm />
        </ProductContext.Provider>
      );

      const nameInput =
        screen.getByLabelText(
          /product name/i
        );

      fireEvent.change(
        nameInput,
        {
          target: {
            value: "Gaming Laptop"
          }
        }
      );

      expect(
        nameInput.value
      ).toBe(
        "Gaming Laptop"
      );

    }
  );

});